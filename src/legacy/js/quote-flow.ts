// @ts-nocheck -- ported unchanged from the original vanilla quote.js; it drives the static quote markup.
/* Quote flow: 4-step enquiry form.
   Client-side checks are a convenience; the server re-validates everything and
   its field errors are shown here too. */
export function initQuoteFlow(): (() => void) | undefined {

  var form = document.getElementById("quote-form");
  if (!form || form.dataset.ready) return;
  form.dataset.ready = "1";

  var panels = Array.prototype.slice.call(form.querySelectorAll(".step-panel"));
  var progressItems = document.querySelectorAll("#progress-list .progress-item");
  var bars = document.querySelectorAll("#progress-bars span");
  var label = document.getElementById("progress-label");
  var status = document.getElementById("step-status");
  var enquiry = document.getElementById("enquiry");
  var confirmation = document.getElementById("confirmation");
  var formError = document.getElementById("form-error");
  var submitBtn = document.getElementById("submit-btn");

  var STEP_NAMES = ["Location", "Car details", "Your details", "Review"];
  var current = 1;
  var submitting = false;

  // Which step owns which server-side field (used to jump back to the right step).
  var FIELD_STEP = {
    postal: 1,
    service: 2, year: 2, make: 2, model: 2, ownership: 2, condition: 2, drivable: 2, mileage: 2, notes: 2,
    fullname: 3, phone: 3, contact: 3, consent: 4
  };

  /* ---- Year select (current year + 1 back to 1980) ---- */
  var year = document.getElementById("year");
  year.textContent = "";
  var thisYear = new Date().getFullYear();
  var blank = document.createElement("option");
  blank.value = "";
  blank.textContent = "Select year";
  year.appendChild(blank);
  for (var y = thisYear + 1; y >= 1980; y--) {
    var o = document.createElement("option");
    o.value = o.textContent = String(y);
    year.appendChild(o);
  }

  /* ---- Pre-fill from ?service= and ?postal= (links from other pages) ---- */
  var params = new URLSearchParams(window.location.search);
  var svc = params.get("service");
  var service = document.getElementById("service");
  if (svc && service.querySelector('option[value="' + svc.replace(/[^a-z-]/g, "") + '"]')) service.value = svc;
  var pc = params.get("postal");
  if (pc) document.getElementById("postal").value = pc.slice(0, 7).toUpperCase();

  /* ---- Validation rules (mirror the server) ---- */
  var POSTAL = /^[KLMNP]\d[A-Z][ -]?\d[A-Z]\d$/i;

  var rules = {
    1: [{ id: "postal", msg: "Enter an Ontario postal code, for example M4C 1A1.", test: function (v) { return POSTAL.test(v); } }],
    2: [
      { id: "service", msg: "Choose a service." },
      { id: "year", msg: "Choose the vehicle’s year." },
      { id: "make", msg: "Choose the vehicle’s make." },
      { id: "model", msg: "Enter the vehicle’s model." },
      { id: "condition", msg: "Choose the vehicle’s condition." },
      { id: "ownership", msg: "Tell us about the vehicle permit." },
      { id: "drivable", msg: "Tell us whether it is drivable." },
      { id: "mileage", msg: "Mileage must be a whole number from 0 to 2,000,000.", optional: true,
        test: function (v) { var n = v.replace(/[,\s]/g, ""); return /^\d{1,7}$/.test(n) && Number(n) <= 2000000; } }
    ],
    3: [
      { id: "fullname", msg: "Enter your full name.", test: function (v) { return v.length >= 2; } },
      { id: "phone", msg: "Enter a phone number we can reach you on.", test: function (v) { var d = v.replace(/\D/g, ""); return /^[+()\-.\s\d]{7,25}$/.test(v) && d.length >= 10 && d.length <= 15; } }
    ],
    4: []
  };

  function errorEl(input) {
    var id = input.id + "-error";
    var err = document.getElementById(id);
    if (!err) {
      err = document.createElement("p");
      err.className = "field__error";
      err.id = id;
      err.hidden = true;
      var holder = input.closest(".field") || input.parentNode;
      holder.appendChild(err);
    }
    return err;
  }

  function setError(input, message) {
    var err = errorEl(input);
    var d = (input.getAttribute("aria-describedby") || "").split(" ").filter(Boolean);
    if (message) {
      err.textContent = message;
      err.hidden = false;
      input.setAttribute("aria-invalid", "true");
      if (d.indexOf(err.id) === -1) d.push(err.id);
      input.setAttribute("aria-describedby", d.join(" "));
    } else {
      err.hidden = true;
      err.textContent = "";
      input.removeAttribute("aria-invalid");
    }
  }

  function validate(step) {
    var firstBad = null;
    rules[step].forEach(function (r) {
      var input = document.getElementById(r.id);
      var v = input.value.trim();
      var ok;
      if (r.optional && v === "") ok = true;
      else ok = r.test ? r.test(v) : v !== "";
      setError(input, ok ? "" : r.msg);
      if (!ok && !firstBad) firstBad = input;
    });

    if (step === 3) {
      var chosen = form.querySelector('input[name="contact"]:checked');
      var cerr = document.getElementById("contact-method-error");
      if (!chosen) {
        cerr.textContent = "Choose how you’d like us to contact you.";
        cerr.hidden = false;
        if (!firstBad) firstBad = form.querySelector('input[name="contact"]');
      } else {
        cerr.hidden = true;
      }
    }

    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  // Clear an error as soon as the field is corrected
  function clearOnEdit(e) {
    var t = e.target;
    if (t.getAttribute && t.getAttribute("aria-invalid") === "true" && t.id !== "photos") setError(t, "");
    if (t.name === "contact") document.getElementById("contact-method-error").hidden = true;
  }
  form.addEventListener("input", clearOnEdit);
  form.addEventListener("change", clearOnEdit);

  /* ---- Step navigation ---- */
  function reduceMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function show(step, moveFocus) {
    current = step;
    panels.forEach(function (p) {
      p.hidden = Number(p.getAttribute("data-step")) !== step;
    });

    progressItems.forEach(function (li) {
      var n = Number(li.getAttribute("data-step"));
      var state = n < step ? "done" : n === step ? "current" : "upcoming";
      li.setAttribute("data-state", state);
      var lab = li.querySelector(".progress-item__label");
      if (state === "done") {
        if (!lab.querySelector(".icon--check")) {
          var ic = document.createElement("span");
          ic.className = "icon icon--check";
          ic.setAttribute("aria-hidden", "true");
          lab.replaceChild(ic, lab.querySelector(".progress-item__num"));
        }
        li.setAttribute("aria-label", STEP_NAMES[n - 1] + ", completed");
      } else {
        if (!lab.querySelector(".progress-item__num")) {
          var sp = document.createElement("span");
          sp.className = "progress-item__num";
          sp.textContent = "0" + n;
          lab.replaceChild(sp, lab.querySelector(".icon--check"));
        }
        li.removeAttribute("aria-label");
      }
      if (state === "current") li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
    });

    bars.forEach(function (b, i) { b.classList.toggle("is-active", i < step); });
    label.textContent = "Step " + step + " of 4 · " + STEP_NAMES[step - 1];
    status.textContent = "Step " + step + " of 4: " + STEP_NAMES[step - 1];
    if (step === 4) buildReview();

    if (moveFocus) {
      var title = panels[step - 1].querySelector(".form-card__title");
      if (title) title.focus({ preventScroll: true });
      var top = form.getBoundingClientRect().top + window.pageYOffset - 24;
      window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion() ? "auto" : "smooth" });
    }
  }

  form.addEventListener("click", function (e) {
    var next = e.target.closest("[data-next]");
    var back = e.target.closest("[data-back]");
    var go = e.target.closest("[data-goto]");
    if (next) {
      if (validate(current)) show(current + 1, true);
    } else if (back) {
      show(current - 1, true);
    } else if (go) {
      show(Number(go.getAttribute("data-goto")), true);
    }
  });

  // Enter inside a text field advances instead of submitting early.
  form.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "checkbox" && e.target.type !== "radio" && current < 4) {
      e.preventDefault();
      if (validate(current)) show(current + 1, true);
    }
  });

  /* ---- Postal tidy-up ---- */
  var postal = document.getElementById("postal");
  postal.addEventListener("blur", function () {
    var v = postal.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    postal.value = v.length === 6 ? v.slice(0, 3) + " " + v.slice(3) : postal.value.toUpperCase();
  });
  /* ---- Review summary (all text set via textContent) ---- */
  function val(id) { return document.getElementById(id).value.trim(); }
  function selText(id) {
    var s = document.getElementById(id);
    return s.options[s.selectedIndex] ? s.options[s.selectedIndex].text : "";
  }
  function lines(el, arr) {
    el.textContent = "";
    arr.filter(Boolean).forEach(function (t, i, a) {
      el.appendChild(document.createTextNode(t));
      if (i < a.length - 1) el.appendChild(document.createElement("br"));
    });
  }

  function buildReview() {
    var drivable = val("drivable") === "Yes" ? "Drivable" : "Not drivable";
    lines(document.getElementById("review-vehicle"), [
      selText("service"),
      [val("year"), val("make"), val("model")].filter(Boolean).join(" ") + " · " + val("condition") + " · " + drivable + " · Permit: " + val("ownership"),
      val("mileage") ? val("mileage") + " km" : "",
      val("notes") ? "Notes: " + val("notes") : ""
    ]);
    var contact = form.querySelector('input[name="contact"]:checked');
    lines(document.getElementById("review-contact"), [
      val("fullname"),
      val("phone"),
      "Preferred contact: " + (contact ? contact.value : "—")
    ]);
    lines(document.getElementById("review-pickup"), [
      "Ontario · " + val("postal")
    ]);
  }

  /* ---- Submit to the server ---- */
  function showFormError(msg) {
    formError.textContent = msg;
    formError.hidden = !msg;
  }

  function applyServerErrors(fields) {
    var firstStep = 5;
    var firstInput = null;
    Object.keys(fields).forEach(function (name) {
      var step = FIELD_STEP[name] || 4;
      if (name === "contact") {
        var cerr = document.getElementById("contact-method-error");
        cerr.textContent = fields[name];
        cerr.hidden = false;
        if (step < firstStep) { firstStep = step; firstInput = form.querySelector('input[name="contact"]'); }
        return;
      }
      var input = document.getElementById(name);
      if (!input) return;
      setError(input, fields[name]);
      if (step < firstStep) { firstStep = step; firstInput = input; }
    });
    if (firstStep === 5) { showFormError("Please check your details and try again."); return; }
    show(firstStep, true);
    if (firstInput) setTimeout(function () { try { firstInput.focus(); } catch (e) { /* hidden */ } }, 0);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (submitting) return;
    showFormError("");
    for (var step = 1; step <= 3; step++) {
      if (!validate(step)) { show(step, true); return; }
    }

    var consent = document.getElementById("consent");
    if (!consent.checked) {
      setError(consent, "Please acknowledge the privacy notice to send your enquiry.");
      consent.focus();
      return;
    }
    setError(consent, "");

    submitting = true;
    submitBtn.disabled = true;
    var original = submitBtn.firstChild.nodeValue;
    submitBtn.firstChild.nodeValue = "Sending… ";

    fetch("/api/public/enquiries", { method: "POST", body: new FormData(form), credentials: "same-origin" })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) { return { res: res, data: data }; });
      })
      .then(function (r) {
        if (r.res.status === 201) return done(r.data);
        if (r.res.status === 422 && r.data.fields) return applyServerErrors(r.data.fields);
        if (r.res.status === 429) return showFormError(r.data.message || "Too many requests. Please try again later.");
        if (r.res.status === 413) return showFormError("Your photos are too large to send. Try fewer or smaller photos.");
        showFormError("We couldn’t send your enquiry just now. Please try again in a moment.");
      })
      .catch(function () {
        showFormError("We couldn’t reach the server. Check your connection and try again — your details are still here.");
      })
      .then(function () {
        submitting = false;
        submitBtn.disabled = false;
        submitBtn.firstChild.nodeValue = original;
      });
  });

  function done(data) {
    var s = data.summary || {};
    document.getElementById("confirm-name").textContent = s.firstName || val("fullname").split(/\s+/)[0] || "there";
    document.getElementById("confirm-ref").textContent = data.reference || "";
    document.getElementById("confirm-detail").textContent =
      [s.vehicle, s.postal || val("postal")].filter(Boolean).join(" · ");

    if (data.reference) {
      try { sessionStorage.setItem("enquiryRef", data.reference); } catch (e) { /* ignore */ }
    }
    enquiry.hidden = true;
    confirmation.hidden = false;
    var card = confirmation.querySelector(".confirm__card");
    card.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" });
    form.reset();
  }

  document.getElementById("consent").addEventListener("change", function () {
    if (this.checked) setError(this, "");
  });

  show(1, false);
}
