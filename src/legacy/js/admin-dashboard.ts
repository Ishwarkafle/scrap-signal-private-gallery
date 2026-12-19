// @ts-nocheck -- ported from the original vanilla admin.js; data now comes from Lovable Cloud with row-level security.
import { supabase } from "@/lib/supabase";
import { SERVICE_LABELS, STATUS_LABELS } from "@/lib/site-config";
import { passwordChangeError } from "@/lib/password-change";

export function initAdminDashboard(): () => void {
  var $ = function (id) { return document.getElementById(id); };
  var state = { admin: null, status: "", q: "", page: 1, pageSize: 20, total: 0, openId: null, opener: null, mode: "signin" };
  var cleanups = [];
  function on(target, ev, fn) { target.addEventListener(ev, fn); cleanups.push(function () { target.removeEventListener(ev, fn); }); }

  function el(tag, props, children) {
    var n = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) {
      if (k === "text") n.textContent = props[k];
      else if (k === "class") n.className = props[k];
      else n.setAttribute(k, props[k]);
    });
    (children || []).forEach(function (c) { n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function fmtDate(v) { return new Date(v).toLocaleString("en-CA", { dateStyle: "medium", timeStyle: "short" }); }
  function banner(msg, kind) { $("banner").textContent = msg || ""; $("banner").hidden = !msg; $("banner").dataset.kind = kind || "error"; }
  function check(res) { if (res.error) throw res.error; return res.data; }
  function audit(action, entity, entityId, detail) {
    if (!state.admin) return;
    supabase.from("audit_log").insert({ actor_id: state.admin.id, action: action, entity: entity || null, entity_id: entityId || null, detail: detail ? String(detail).slice(0, 500) : null }).then(function () {});
  }

  /* ---------- sign-in views ---------- */
  function setMode(mode, message) {
    state.mode = mode;
    var titles = { signin: "Admin sign in", signup: "Create your password", forgot: "Reset your password", reset: "Choose a new password" };
    var btns = { signin: "Sign in", signup: "Create password", forgot: "Send reset link", reset: "Save new password" };
    $("login-title").textContent = titles[mode];
    $("login-btn").textContent = btns[mode];
    $("email-field").hidden = mode === "reset";
    $("password-field").hidden = mode === "forgot";
    $("password").setAttribute("autocomplete", mode === "signin" ? "current-password" : "new-password");
    $("signup-help").hidden = mode !== "signup";
    $("mode-signin").hidden = mode === "signin" || mode === "reset";
    $("mode-signup").hidden = mode !== "signin";
    $("mode-forgot").hidden = mode !== "signin";
    var e = $("login-error"); e.textContent = message || ""; e.hidden = !message;
    var ok = $("login-info"); ok.hidden = true;
  }
  function info(msg) { var ok = $("login-info"); ok.textContent = msg; ok.hidden = false; $("login-error").hidden = true; }

  function showLogin(message) {
    state.admin = null;
    $("app-view").hidden = true;
    $("login-view").hidden = false;
    $("password").value = "";
    if (state.mode === "reset") setMode("reset", message); else setMode("signin", message);
    if ($("detail").open) $("detail").close();
    if ($("password-dialog").open) $("password-dialog").close();
  }
  function showApp() {
    $("login-view").hidden = true;
    $("app-view").hidden = false;
    $("user-label").textContent = state.admin.name + " (" + state.admin.role + ")";
    loadStats(); loadList();
  }

  async function resolveStaff(session) {
    if (!session) { showLogin(""); return; }
    var user = session.user;
    var roles = await supabase.from("user_roles").select("role").eq("user_id", user.id);
    if (roles.error) throw roles.error;
    var list = (roles.data || []).map(function (r) { return r.role; });
    if (!list.length) {
      await supabase.auth.signOut();
      showLogin("This account doesn’t have dashboard access. Ask the business owner to add your email.");
      return;
    }
    var prof = await supabase.from("staff_profiles").select("name").eq("user_id", user.id).maybeSingle();
    if (prof.error) throw prof.error;
    state.admin = { id: user.id, email: user.email, name: (prof.data && prof.data.name) || user.email, role: list.indexOf("admin") >= 0 ? "admin" : "viewer" };
    showApp();
  }

  on($("login-form"), "submit", async function (e) {
    e.preventDefault();
    var btn = $("login-btn"); btn.disabled = true;
    var email = $("email").value.trim(); var password = $("password").value;
    try {
      if (state.mode === "signin") {
        var r = await supabase.auth.signInWithPassword({ email: email, password: password });
        if (r.error) throw r.error;
        await resolveStaff(r.data.session);
        audit("login", "admin", null, null);
      } else if (state.mode === "signup") {
        var s = await supabase.auth.signUp({ email: email, password: password, options: { emailRedirectTo: window.location.origin + "/admin" } });
        if (s.error) throw s.error;
        if (s.data.session) await resolveStaff(s.data.session);
        else { setMode("signin"); info("Check your inbox and click the link to verify your email, then sign in."); }
      } else if (state.mode === "forgot") {
        var f = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + "/admin" });
        if (f.error) throw f.error;
        setMode("signin"); info("If that email has an account, a reset link is on its way.");
      } else if (state.mode === "reset") {
        var u = await supabase.auth.updateUser({ password: password });
        if (u.error) throw u.error;
        state.mode = "signin";
        var sess = await supabase.auth.getSession();
        await resolveStaff(sess.data.session);
      }
    } catch (err) {
      var msg = err && err.message ? err.message : "Can’t reach the server.";
      if (/invalid login/i.test(msg)) msg = "Email or password is incorrect.";
      if (/email not confirmed/i.test(msg)) msg = "Please verify your email first — check your inbox for the link.";
      showLogin(msg);
    } finally { btn.disabled = false; }
  });
  on($("mode-signup"), "click", function () { setMode("signup"); });
  on($("mode-forgot"), "click", function () { setMode("forgot"); });
  on($("mode-signin"), "click", function () { setMode("signin"); });

  on($("logout-btn"), "click", async function () {
    audit("logout", "admin", null, null);
    await supabase.auth.signOut();
    showLogin("");
  });

  /* ---------- signed-in password change ---------- */
  var passwordDialog = $("password-dialog");
  function closePasswordDialog() { passwordDialog.close(); }
  on($("change-password-btn"), "click", function () {
    $("password-form").reset();
    $("password-error").hidden = true;
    $("password-error").textContent = "";
    passwordDialog.showModal();
  });
  on($("password-close"), "click", closePasswordDialog);
  on($("password-cancel"), "click", closePasswordDialog);
  on(passwordDialog, "click", function (event) { if (event.target === passwordDialog) closePasswordDialog(); });
  on(passwordDialog, "close", function () { $("change-password-btn").focus(); });
  on($("password-form"), "submit", async function (event) {
    event.preventDefault();
    var current = $("current-password").value;
    var next = $("new-password").value;
    var validation = passwordChangeError(current, next, $("confirm-password").value);
    var error = $("password-error");
    if (validation) {
      error.textContent = validation;
      error.hidden = false;
      return;
    }
    var save = $("password-save");
    save.disabled = true;
    error.hidden = true;
    try {
      var result = await supabase.auth.updateUser({ password: next, current_password: current });
      if (result.error) throw result.error;
      closePasswordDialog();
      banner("Password updated.", "success");
      audit("password_change", "admin", null, null);
    } catch (err) {
      error.textContent = err && err.message ? err.message : "Couldn’t update the password. Please try again.";
      error.hidden = false;
    } finally {
      save.disabled = false;
    }
  });

  /* ---------- tabs ---------- */
  document.querySelectorAll(".a-tab").forEach(function (t) {
    on(t, "click", function () {
      var name = t.getAttribute("data-tab");
      document.querySelectorAll(".a-tab").forEach(function (o) {
        if (o === t) o.setAttribute("aria-current", "page"); else o.removeAttribute("aria-current");
      });
      $("tab-enquiries").hidden = name !== "enquiries";
      $("tab-audit").hidden = name !== "audit";
      if (name === "audit") loadAudit();
    });
  });

  /* ---------- stats ---------- */
  async function loadStats() {
    try {
      var keys = Object.keys(STATUS_LABELS);
      var counts = await Promise.all(keys.map(function (k) {
        return supabase.from("enquiries").select("id", { count: "exact", head: true }).eq("status", k).then(function (r) { if (r.error) throw r.error; return r.count || 0; });
      }));
      var byStatus = {}; var total = 0;
      keys.forEach(function (k, i) { byStatus[k] = counts[i]; total += counts[i]; });
      var ul = $("stats"); ul.textContent = "";
      [["", "All", total]].concat(keys.map(function (k) { return [k, STATUS_LABELS[k], byStatus[k]]; })).forEach(function (row) {
        var b = el("button", { type: "button", "aria-pressed": String(state.status === row[0]) }, [
          el("span", { class: "a-stat__n", text: String(row[2]) }),
          el("span", { class: "a-stat__l", text: row[1] })
        ]);
        b.addEventListener("click", function () { state.status = row[0]; state.page = 1; $("status-filter").value = row[0]; loadList(); loadStats(); });
        ul.appendChild(el("li", { class: "a-stat", "data-active": String(state.status === row[0]) }, [b]));
      });
    } catch (e) { /* keep previous */ }
  }

  var filter = $("status-filter");
  if (filter.options.length <= 1) Object.keys(STATUS_LABELS).forEach(function (k) { filter.appendChild(el("option", { value: k, text: STATUS_LABELS[k] })); });
  on(filter, "change", function () { state.status = filter.value; state.page = 1; loadList(); loadStats(); });

  var timer;
  on($("search"), "input", function () {
    clearTimeout(timer);
    timer = setTimeout(function () { state.q = $("search").value.trim(); state.page = 1; loadList(); }, 300);
  });
  on($("filters"), "submit", function (e) { e.preventDefault(); });

  function badge(status) { return el("span", { class: "a-badge", "data-status": status, text: STATUS_LABELS[status] || status }); }

  function applyFilters(query) {
    if (state.status) query = query.eq("status", state.status);
    if (state.q) {
      var like = "%" + state.q.replace(/[\\%_,()*]/g, " ") + "%";
      query = query.or(["reference", "full_name", "email", "phone", "make", "model", "postal_code"].map(function (c) { return c + ".ilike." + like; }).join(","));
    }
    return query;
  }

  /* ---------- list ---------- */
  async function loadList() {
    try {
      var from = (state.page - 1) * state.pageSize;
      var res = await applyFilters(supabase.from("enquiries").select("*, enquiry_photos(count)", { count: "exact" }))
        .order("created_at", { ascending: false }).order("id", { ascending: false }).range(from, from + state.pageSize - 1);
      if (res.error) throw res.error;
      banner("");
      var total = res.count || 0;
      var body = $("rows"); body.textContent = "";
      if (!res.data.length) body.appendChild(el("tr", null, [el("td", { class: "a-empty", colspan: "8", text: "No enquiries match." })]));
      res.data.forEach(function (e) {
        var photoCount = (e.enquiry_photos && e.enquiry_photos[0] && e.enquiry_photos[0].count) || 0;
        var open = el("button", { type: "button", class: "a-link", text: "Open" });
        open.setAttribute("aria-label", "Open enquiry " + e.reference);
        open.addEventListener("click", function () { openDetail(e.id, open); });
        var waitH = Math.floor((Date.now() - new Date(e.created_at).getTime()) / 3600000);
        var tr = el("tr", { class: e.status === "new" ? "is-new" : "" }, [
          el("td", null, [el("strong", { text: e.reference })]),
          el("td", null, [fmtDate(e.created_at), el("span", { class: "a-sub", text: waitH < 1 ? "Waiting under 1 h" : "Waiting " + waitH + " h" })]),
          el("td", null, [e.full_name, el("span", { class: "a-sub", text: e.email || e.phone })]),
          el("td", null, [[e.vehicle_year, e.make, e.model].join(" "), el("span", { class: "a-sub", text: photoCount ? photoCount + " photo" + (photoCount > 1 ? "s" : "") : "" })]),
          el("td", { text: SERVICE_LABELS[e.service] || e.service }),
          el("td", { text: e.city || e.postal_code }),
          el("td", null, [badge(e.status)]),
          el("td", null, [open])
        ]);
        body.appendChild(tr);
      });
      var pages = Math.max(1, Math.ceil(total / state.pageSize));
      $("page-label").textContent = "Page " + state.page + " of " + pages;
      $("prev-page").disabled = state.page <= 1;
      $("next-page").disabled = state.page >= pages;
      $("list-status").textContent = total + (total === 1 ? " enquiry" : " enquiries") + (state.status || state.q ? " (filtered)" : "");
    } catch (err) { banner("Couldn’t load enquiries. " + (err.message || "")); }
  }
  on($("prev-page"), "click", function () { if (state.page > 1) { state.page--; loadList(); } });
  on($("next-page"), "click", function () { state.page++; loadList(); });

  /* ---------- CSV export ---------- */
  function csvCell(v) {
    if (v === null || v === undefined) return "";
    var s = String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  on($("export-btn"), "click", async function (ev) {
    ev.preventDefault();
    try {
      var rows = [];
      for (var from = 0; ; from += 1000) {
        var r = check(await supabase.from("enquiries").select("*").order("created_at", { ascending: false }).range(from, from + 999));
        rows = rows.concat(r);
        if (r.length < 1000) break;
      }
      var head = ["Reference", "Status", "Submitted (UTC)", "Service", "Year", "Make", "Model", "Condition", "Drivable", "Ownership", "Mileage km", "VIN", "Name", "Email", "Phone", "Preferred contact", "City", "Postal code", "Street", "Access"];
      var lines = [head.map(csvCell).join(",")];
      rows.forEach(function (e) {
        lines.push([e.reference, e.status, new Date(e.created_at).toISOString(), SERVICE_LABELS[e.service] || e.service, e.vehicle_year, e.make, e.model, e.condition, e.drivable ? "Yes" : "No", e.ownership, e.mileage_km, e.vin, e.full_name, e.email, e.phone, e.contact_method, e.city, e.postal_code, e.street, e.access_notes].map(csvCell).join(","));
      });
      var blob = new Blob(["\uFEFF" + lines.join("\r\n") + "\r\n"], { type: "text/csv;charset=utf-8" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "enquiries.csv";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      audit("export_csv", "enquiry", null, rows.length + " rows");
    } catch (err) { banner("Couldn’t export enquiries. " + (err.message || "")); }
  });

  /* ---------- audit log ---------- */
  async function loadAudit() {
    try {
      var items = check(await supabase.from("audit_log").select("*").order("id", { ascending: false }).limit(100));
      var names = check(await supabase.from("staff_profiles").select("user_id, name"));
      var byId = {}; names.forEach(function (n) { byId[n.user_id] = n.name; });
      var body = $("audit-rows"); body.textContent = "";
      items.forEach(function (a) {
        body.appendChild(el("tr", null, [
          el("td", { text: fmtDate(a.created_at) }), el("td", { text: byId[a.actor_id] || "—" }),
          el("td", { text: a.action }), el("td", { text: a.entity ? a.entity + (a.entity_id ? " #" + a.entity_id : "") : "—" }),
          el("td", { text: a.detail || "" })
        ]));
      });
    } catch (err) { banner("Couldn’t load the activity log."); }
  }

  /* ---------- detail ---------- */
  var dlg = $("detail");
  function row(dl, k, v) { if (v === null || v === undefined || v === "") return; dl.appendChild(el("dt", { text: k })); dl.appendChild(el("dd", { text: String(v) })); }
  function section(title, content) { return el("section", { class: "a-section" }, [el("h3", { text: title })].concat(content)); }
  var canWrite = function () { return state.admin && state.admin.role === "admin"; };

  async function getEnquiry(id) {
    var e = check(await supabase.from("enquiries").select("*").eq("id", id).maybeSingle());
    if (!e) throw new Error("Not found");
    var photos = check(await supabase.from("enquiry_photos").select("id, storage_path, original_name").eq("enquiry_id", id).order("id"));
    var signed = photos.length ? check(await supabase.storage.from("enquiry-photos").createSignedUrls(photos.map(function (p) { return p.storage_path; }), 600)) : [];
    var notes = check(await supabase.from("enquiry_notes").select("id, body, created_at, author_id").eq("enquiry_id", id).order("id", { ascending: false }));
    var profs = check(await supabase.from("staff_profiles").select("user_id, name"));
    var byId = {}; profs.forEach(function (n) { byId[n.user_id] = n.name; });
    e.photos = photos.map(function (p, i) { return { id: p.id, name: p.original_name, url: signed[i] && signed[i].signedUrl }; });
    e.notes = notes.map(function (n) { return { id: n.id, body: n.body, createdAt: n.created_at, author: byId[n.author_id] || "Former admin" }; });
    return e;
  }

  async function openDetail(id, opener) {
    state.openId = id; state.opener = opener || state.opener;
    try {
      var e = await getEnquiry(id);
      audit("view", "enquiry", id, null);
      renderDetail(e);
      if (!dlg.open) dlg.showModal();
    } catch (err) { banner("Couldn’t open that enquiry. " + (err.message || "")); }
  }

  function renderDetail(e) {
    $("detail-title").textContent = e.reference + " · " + e.full_name;
    var body = $("detail-body"); body.textContent = "";

    var vehicle = el("dl", { class: "a-dl" });
    row(vehicle, "Service", SERVICE_LABELS[e.service] || e.service);
    row(vehicle, "Vehicle", [e.vehicle_year, e.make, e.model].filter(Boolean).join(" "));
    row(vehicle, "Condition", e.condition + (e.drivable ? " · drivable" : " · not drivable"));
    row(vehicle, "Mileage", e.mileage_km != null ? Number(e.mileage_km).toLocaleString("en-CA") + " km" : "");
    row(vehicle, "Ownership / permit", e.ownership);
    row(vehicle, "VIN", e.vin); row(vehicle, "Notes", e.vehicle_notes);

    var contact = el("dl", { class: "a-dl" });
    row(contact, "Name", e.full_name);
    row(contact, "Email", e.email); row(contact, "Phone", e.phone); row(contact, "Prefers", e.contact_method);
    var digits = String(e.phone || "").replace(/\D/g, "");
    if (digits) {
      contact.appendChild(el("dt", { text: "Reach" }));
      var links = el("dd", { class: "a-inline" }, [
        el("a", { href: "tel:" + digits, class: "a-link", text: "Call" }),
        el("a", { href: "https://wa.me/" + digits, class: "a-link", rel: "noopener noreferrer", target: "_blank", text: "WhatsApp" })
      ]);
      if (e.email) links.appendChild(el("a", { href: "mailto:" + e.email, class: "a-link", text: "Email" }));
      contact.appendChild(links);
    }

    var pickup = el("dl", { class: "a-dl" });
    row(pickup, "Address", [e.street, e.city, "ON", e.postal_code].filter(Boolean).join(", "));
    row(pickup, "Access", e.access_notes);
    row(pickup, "Received", fmtDate(e.created_at)); row(pickup, "Privacy notice accepted", fmtDate(e.consent_at));

    var sel = el("select", { id: "status-select" });
    Object.keys(STATUS_LABELS).forEach(function (k) {
      var o = el("option", { value: k, text: STATUS_LABELS[k] }); if (k === e.status) o.selected = true; sel.appendChild(o);
    });
    var save = el("button", { type: "button", class: "a-btn a-btn--primary", text: "Update status" });
    sel.disabled = save.disabled = !canWrite();
    save.addEventListener("click", async function () {
      save.disabled = true;
      try {
        check(await supabase.from("enquiries").update({ status: sel.value }).eq("id", e.id).select("id"));
        audit("status_change", "enquiry", e.id, sel.value);
        renderDetail(await getEnquiry(e.id)); loadList(); loadStats();
      } catch (err) { banner(err.message); save.disabled = false; }
    });
    var statusBox = el("div", { class: "a-inline" }, [el("div", { class: "a-field" }, [el("label", { for: "status-select", text: "Status" }), sel]), save]);

    var photos = el("ul", { class: "a-photos" });
    e.photos.forEach(function (ph) {
      if (!ph.url) return;
      var img = el("img", { src: ph.url, alt: "Customer photo: " + ph.name, loading: "lazy" });
      photos.appendChild(el("li", null, [el("a", { href: ph.url, target: "_blank", rel: "noopener noreferrer" }, [img])]));
    });

    var notes = el("ul", { class: "a-notes" });
    e.notes.forEach(function (n) {
      notes.appendChild(el("li", { class: "a-note" }, [el("small", { text: n.author + " · " + fmtDate(n.createdAt) }), document.createTextNode(n.body)]));
    });
    var ta = el("textarea", { id: "note-body", rows: "3", maxlength: "2000" });
    var add = el("button", { type: "button", class: "a-btn", text: "Add note" });
    ta.disabled = add.disabled = !canWrite();
    add.addEventListener("click", async function () {
      if (!ta.value.trim()) { ta.focus(); return; }
      add.disabled = true;
      try {
        check(await supabase.from("enquiry_notes").insert({ enquiry_id: e.id, author_id: state.admin.id, body: ta.value.trim().slice(0, 2000) }));
        audit("add_note", "enquiry", e.id, null);
        renderDetail(await getEnquiry(e.id));
      } catch (err) { banner(err.message); add.disabled = false; }
    });

    var del = el("button", { type: "button", class: "a-btn a-btn--danger", text: "Delete enquiry permanently" });
    del.disabled = !canWrite();
    del.addEventListener("click", async function () {
      if (!window.confirm("Permanently delete " + e.reference + " and its photos? This cannot be undone.")) return;
      try {
        var paths = check(await supabase.from("enquiry_photos").select("storage_path").eq("enquiry_id", e.id)).map(function (p) { return p.storage_path; });
        if (paths.length) check(await supabase.storage.from("enquiry-photos").remove(paths));
        check(await supabase.from("enquiries").delete().eq("id", e.id).select("id"));
        audit("delete", "enquiry", e.id, "privacy erasure");
        dlg.close(); loadList(); loadStats();
      } catch (err) { banner(err.message); }
    });

    body.appendChild(el("div", null, [badge(e.status)]));
    body.appendChild(section("Review", [statusBox]));
    body.appendChild(section("Vehicle", [vehicle]));
    body.appendChild(section("Customer", [contact]));
    body.appendChild(section("Pickup", [pickup]));
    if (e.photos.length) body.appendChild(section("Photos (" + e.photos.length + ")", [photos]));
    body.appendChild(section("Internal notes", [notes, el("div", { class: "a-field" }, [el("label", { for: "note-body", text: "New note" }), ta]), el("div", null, [add])]));
    if (state.admin.role !== "admin") body.appendChild(el("p", { class: "a-muted", text: "You have read-only access." }));
    body.appendChild(section("Privacy", [del]));
  }

  on($("detail-close"), "click", function () { dlg.close(); });
  on(dlg, "click", function (ev) { if (ev.target === dlg) dlg.close(); });
  on(dlg, "close", function () { if (state.opener && document.contains(state.opener)) state.opener.focus(); });

  /* ---------- boot ---------- */
  var sub = supabase.auth.onAuthStateChange(function (event, session) {
    if (event === "PASSWORD_RECOVERY") { state.mode = "reset"; $("app-view").hidden = true; $("login-view").hidden = false; setMode("reset"); }
    else if (event === "SIGNED_OUT") { if (!state.admin) return; showLogin("Your session has ended. Please sign in again."); }
  });
  supabase.auth.getSession().then(function (r) {
    if (r.error) throw r.error;
    if (state.mode !== "reset") return resolveStaff(r.data.session);
  }).catch(function (err) {
    showLogin("Couldn’t connect to the admin service. " + (err && err.message ? err.message : "Check your Supabase configuration and try again."));
  });

  return function () { cleanups.forEach(function (f) { f(); }); sub.data.subscription.unsubscribe(); clearTimeout(timer); };
}
