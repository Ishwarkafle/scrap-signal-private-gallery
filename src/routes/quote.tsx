import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { z } from "zod";
import { initQuoteFlow } from "@/legacy/js/quote-flow";

const searchSchema = z.object({
  service: z.string().optional(),
  postal: z.string().optional(),
});

export const Route = createFileRoute("/quote")({
  validateSearch: searchSchema,
  head: () => ({
  "meta": [
    {
      "title": "Request a quote — Auto Scrap Removal"
    },
    {
      "name": "description",
      "content": "Your car. Your cash. No hassle. Free towing · 10+ years of experience · A real person reviews your car."
    },
    {
      "property": "og:title",
      "content": "Request a quote — Auto Scrap Removal"
    },
    {
      "property": "og:description",
      "content": "Your car. Your cash. No hassle. Free towing · 10+ years of experience · A real person reviews your car."
    },
    {
      "property": "og:type",
      "content": "website"
    },
    {
      "name": "twitter:card",
      "content": "summary_large_image"
    }
  ]
}),
  component: QuotePage,
});

function QuotePage() {
  useEffect(() => {
    initQuoteFlow();
    const postal = document.getElementById("postal") as HTMLInputElement | null;
    const upper = () => {
      if (!postal) return;
      const pos = postal.selectionStart;
      postal.value = postal.value.toUpperCase();
      if (pos !== null) postal.setSelectionRange(pos, pos);
    };
    postal?.addEventListener("input", upper);
    return () => postal?.removeEventListener("input", upper);
  }, []);

  return (
    <div className="quote-page">
      <a className="skip-link" href="#main">Skip to main content</a>

  <header className="quote-header">
    <div className="quote-container quote-header__inner">
      <Link to="/" className="logo official-brand" aria-label="Auto Scrap Removal home"><img src="/favicon.png" alt="Auto Scrap Removal" width={64} height={64} /><span className="official-brand__name">AUTO SCRAP<span>REMOVAL</span></span></Link>
      <p className="quote-header__aside">Guest enquiry &nbsp;/&nbsp; No account needed</p>
      <Link to="/" className="quote-header__exit">Exit <span className="icon icon--close" aria-hidden="true"></span></Link>
    </div>
  </header>

  <main id="main" className="quote-workspace">
    <div className="quote-container quote-workspace__inner">

      
      <div id="enquiry" className="quote-workspace__inner">
        <div className="quote-heading">
          <p className="quote-eyebrow">REQUEST A QUOTE</p>
          <h1 className="quote-title">Your car. Your cash. No hassle.</h1>
          <p className="quote-sub">Free towing · 10+ years of experience · A real person reviews your car.</p>
        </div>

        <div className="quote-layout">
          
          <aside className="progress-side" aria-label="Enquiry progress">
            <ol id="progress-list">
              <li className="progress-item" data-step="1" data-state="current">
                <span className="progress-item__label"><span className="progress-item__num">01</span>Location</span>
                <span className="progress-item__here">You’re here</span>
              </li>
              <li className="progress-item" data-step="2" data-state="upcoming">
                <span className="progress-item__label"><span className="progress-item__num">02</span>Car details</span>
                <span className="progress-item__here">You’re here</span>
              </li>
              <li className="progress-item" data-step="3" data-state="upcoming">
                <span className="progress-item__label"><span className="progress-item__num">03</span>Your details</span>
                <span className="progress-item__here">You’re here</span>
              </li>
              <li className="progress-item" data-step="4" data-state="upcoming">
                <span className="progress-item__label"><span className="progress-item__num">04</span>Review</span>
                <span className="progress-item__here">You’re here</span>
              </li>
            </ol>
            <div className="quote-trust"><strong>10+</strong><span>years of experience</span><hr /><strong>FREE</strong><span>towing with your agreed pickup</span></div>
            <p className="progress-help">Your enquiry is reviewed by a person. We’ll contact you before any offer or pickup is confirmed.</p>
          </aside>

          <div className="progress-compact" aria-hidden="false">
            <p className="progress-compact__label" id="progress-label">Step 1 of 4 · Location</p>
            <div className="progress-compact__bars" id="progress-bars" aria-hidden="true">
              <span className="is-active"></span><span></span><span></span><span></span>
            </div>
          </div>

          <form className="form-card" id="quote-form" noValidate>
            <p className="visually-hidden" role="status" aria-live="polite" id="step-status"></p>
            <div className="hp" aria-hidden="true"><label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>

            
            <section className="step-panel" data-step="1" aria-labelledby="step1-title">
              <p className="quote-step-tag">01 / YOUR LOCATION</p>
              <h2 className="form-card__title" id="step1-title" tabIndex={-1}>Where is your car?</h2>
              <p className="form-card__intro">Start with the postal code where the vehicle is parked. No street address needed.</p>
              <div className="field">
                <label className="field__label" htmlFor="postal">Ontario postal code *</label>
                <input className="field__input quote-postal" id="postal" name="postal" type="text" autoComplete="postal-code" maxLength={7} placeholder="M4C 1A1" autoCapitalize="characters" required aria-describedby="postal-error" />
                <p className="field__error" id="postal-error" hidden></p>
              </div>
              <div className="quote-location-note"><span className="icon icon--check" aria-hidden="true"></span><div><strong>Free towing. One less thing to worry about.</strong><p>Toronto, the GTA and surrounding areas. We’ll confirm coverage and pickup with you before collection.</p></div></div>
              <div className="form-actions form-actions--single"><button className="btn btn--primary btn--form" type="button" data-next>Continue to car details <span className="icon icon--right" aria-hidden="true"></span></button></div>
            </section>

            <section className="step-panel" data-step="2" aria-labelledby="step2-title" hidden>
              <h2 className="form-card__title" id="step2-title" tabIndex={-1}>Tell us about your vehicle</h2>
              <p className="form-card__intro">Start with the basics. Fields marked * are required.</p>

              <div className="field">
                <label className="field__label" htmlFor="service">Service *</label>
                <div className="field__control">
                  <select className="field__input" id="service" name="service" required defaultValue="scrap-car-removal">
                    <option value="scrap-car-removal">Scrap car removal</option>
                    <option value="cash-for-cars">Cash for cars</option>
                    <option value="junk-car-removal">Junk car removal</option>
                    <option value="accident-damaged-car-removal">Accident-damaged car removal</option>
                    <option value="used-car-buying">Used car buying</option>
                    <option value="other-services">Other services</option>
                  </select>
                  <span className="icon icon--chevron field__chevron" aria-hidden="true"></span>
                </div>
                <p className="field__error" id="service-error" hidden></p>
              </div>

              <div className="field-row field-row--2">
                <div className="field">
                  <label className="field__label" htmlFor="year">Year *</label>
                  <div className="field__control">
                    <select className="field__input" id="year" name="year" required></select>
                    <span className="icon icon--chevron field__chevron" aria-hidden="true"></span>
                  </div>
                  <p className="field__error" id="year-error" hidden></p>
                </div>
                <div className="field">
                  <label className="field__label" htmlFor="make">Make *</label>
                  <div className="field__control">
                    <select className="field__input" id="make" name="make" required>
                      <option value="">Select make</option>
                      <option>Acura</option><option>Audi</option><option>BMW</option><option>Buick</option>
                      <option>Chevrolet</option><option>Chrysler</option><option>Dodge</option><option>Ford</option>
                      <option>GMC</option><option>Honda</option><option>Hyundai</option><option>Infiniti</option>
                      <option>Jeep</option><option>Kia</option><option>Lexus</option><option>Mazda</option>
                      <option>Mercedes-Benz</option><option>Mitsubishi</option><option>Nissan</option><option>Pontiac</option>
                      <option>Ram</option><option>Subaru</option><option>Toyota</option><option>Volkswagen</option>
                      <option>Volvo</option><option>Other</option>
                    </select>
                    <span className="icon icon--chevron field__chevron" aria-hidden="true"></span>
                  </div>
                  <p className="field__error" id="make-error" hidden></p>
                </div>
              </div>

              <div className="field-row field-row--2">
                <div className="field">
                  <label className="field__label" htmlFor="model">Model *</label>
                  <input className="field__input" id="model" name="model" type="text" autoComplete="off" required placeholder="e.g. Civic" maxLength={60} />
                  <p className="field__error" id="model-error" hidden></p>
                </div>
                <div className="field">
                  <label className="field__label" htmlFor="ownership">Ownership / permit *</label>
                  <div className="field__control">
                    <select className="field__input" id="ownership" name="ownership" required>
                      <option value="">Select</option>
                      <option>Have it</option>
                      <option>Don't have it</option>
                      <option>Not sure</option>
                    </select>
                    <span className="icon icon--chevron field__chevron" aria-hidden="true"></span>
                  </div>
                  <p className="field__error" id="ownership-error" hidden></p>
                </div>
              </div>

              <div className="field-row field-row--2">
                <div className="field">
                  <label className="field__label" htmlFor="condition">Condition *</label>
                  <div className="field__control">
                    <select className="field__input" id="condition" name="condition" required>
                      <option value="">Select condition</option>
                      <option>Runs and drives</option>
                      <option>Does not run</option>
                      <option>Accident-damaged</option>
                      <option>Scrap or junk</option>
                      <option>Missing parts</option>
                    </select>
                    <span className="icon icon--chevron field__chevron" aria-hidden="true"></span>
                  </div>
                  <p className="field__error" id="condition-error" hidden></p>
                </div>
                <div className="field">
                  <label className="field__label" htmlFor="drivable">Is it drivable? *</label>
                  <div className="field__control">
                    <select className="field__input" id="drivable" name="drivable" required>
                      <option value="">Select</option>
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                    <span className="icon icon--chevron field__chevron" aria-hidden="true"></span>
                  </div>
                  <p className="field__error" id="drivable-error" hidden></p>
                </div>
              </div>

              <div className="field-row field-row--2">
                <div className="field">
                  <label className="field__label" htmlFor="mileage">Mileage in km (optional)</label>
                  <input className="field__input" id="mileage" name="mileage" type="text" inputMode="numeric" autoComplete="off" placeholder="e.g. 182000" maxLength={9} />
                </div>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="notes">Anything else? (optional)</label>
                <textarea className="field__input" id="notes" name="notes" rows={3} maxLength={1000} placeholder="e.g. Engine does not start. The car is in the driveway."></textarea>
              </div>

              <p className="note-box">No VIN or photos needed. Just tell us the basics about your car.</p>

              <div className="form-actions">
                <button className="btn btn--secondary btn--form" type="button" data-back><span className="icon icon--left" aria-hidden="true"></span> Back</button>
                <button className="btn btn--primary btn--form" type="button" data-next>Continue <span className="icon icon--right" aria-hidden="true"></span></button>
              </div>
            </section>

            <section className="step-panel" data-step="3" aria-labelledby="step3-title" hidden>
              <h2 className="form-card__title" id="step3-title" tabIndex={-1}>How can we reach you?</h2>
              <p className="form-card__intro">We’ll use these details to respond to your enquiry.</p>

              <div className="field">
                <label className="field__label" htmlFor="fullname">Full name *</label>
                <input className="field__input" id="fullname" name="fullname" type="text" autoComplete="name" required maxLength={100} placeholder="First and last name" />
                <p className="field__error" id="fullname-error" hidden></p>
              </div>
              <div className="field">
                <label className="field__label" htmlFor="phone">Phone number *</label>
                <input className="field__input" id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required maxLength={25} placeholder="e.g. 416 555 0123" />
                <p className="field__error" id="phone-error" hidden></p>
              </div>

              <fieldset className="field" aria-describedby="contact-method-error">
                <legend className="field__legend">Preferred contact method *</legend>
                <div className="choice-group choice-group--legend">
                  <label className="choice"><input type="radio" name="contact" value="Phone" defaultChecked /><span className="choice__box">Phone</span></label>
                  <label className="choice"><input type="radio" name="contact" value="WhatsApp" /><span className="choice__box">WhatsApp</span></label>
                </div>
                <p className="field__error" id="contact-method-error" hidden></p>
              </fieldset>

              <p className="note-box">Your reference appears after you send. We’ll follow up by phone or WhatsApp — no email or customer account needed.</p>

              <div className="form-actions">
                <button className="btn btn--secondary btn--form" type="button" data-back><span className="icon icon--left" aria-hidden="true"></span> Back</button>
                <button className="btn btn--primary btn--form" type="button" data-next>Continue <span className="icon icon--right" aria-hidden="true"></span></button>
              </div>
            </section>

            <section className="step-panel" data-step="4" aria-labelledby="step4-title" hidden>
              <h2 className="form-card__title" id="step4-title" tabIndex={-1}>Everything look right?</h2>
              <p className="form-card__intro">Review your details before sending your request.</p>

              <div className="review-block">
                <div className="review-block__head">
                  <h3 className="review-block__title">Location</h3>
                  <button className="review-block__edit" type="button" data-goto="1">Edit<span className="visually-hidden"> location details</span></button>
                </div>
                <p className="review-block__body" id="review-pickup"></p>
              </div>
              <div className="review-block">
                <div className="review-block__head">
                  <h3 className="review-block__title">Vehicle</h3>
                  <button className="review-block__edit" type="button" data-goto="2">Edit<span className="visually-hidden"> vehicle details</span></button>
                </div>
                <p className="review-block__body" id="review-vehicle"></p>
              </div>
              <div className="review-block">
                <div className="review-block__head">
                  <h3 className="review-block__title">Your details</h3>
                  <button className="review-block__edit" type="button" data-goto="3">Edit<span className="visually-hidden"> your contact details</span></button>
                </div>
                <p className="review-block__body" id="review-contact"></p>
              </div>

              <div className="field">
                <label className="check">
                  <input type="checkbox" id="consent" name="consent" value="true" required aria-describedby="consent-note consent-error" />
                  <span className="check__box"><span className="icon icon--check" aria-hidden="true"></span></span>
                  <span>I acknowledge the privacy notice and agree that Auto Scrap Removal may contact me about this enquiry. *</span>
                </label>
                <p className="fine-print" id="consent-note">Privacy notice text pending legal approval.</p>
                <p className="field__error" id="consent-error" hidden></p>
              </div>

              <p className="note-box">Submitting this request is not a confirmed offer or pickup booking. A team member will review your details and contact you.</p>

              <p className="form-error" id="form-error" role="alert" hidden></p>

              <div className="form-actions">
                <button className="btn btn--secondary btn--form" type="button" data-back><span className="icon icon--left" aria-hidden="true"></span> Back</button>
                <button className="btn btn--primary btn--form" type="submit" id="submit-btn">Submit enquiry <span className="icon icon--ne" aria-hidden="true"></span></button>
              </div>
            </section>
          </form>
        </div>
      </div>

      
      <div className="confirm" id="confirmation" hidden>
        <section className="confirm__card" tabIndex={-1} aria-labelledby="confirm-title">
          <p className="badge"><span className="icon icon--check" aria-hidden="true"></span>ENQUIRY RECEIVED</p>
          <h1 className="confirm__title" id="confirm-title"><span className="line">Thanks, <span id="confirm-name">there</span>.</span> <span className="line">We’ll take it from here.</span></h1>
          <p className="confirm__text">Your request has been received. Our team will review your vehicle details and contact you to discuss the next steps.</p>
          <div className="reference">
            <p className="reference__label">YOUR ENQUIRY REFERENCE</p>
            <p className="reference__code" id="confirm-ref">ASR-0000</p>
            <p className="reference__detail" id="confirm-detail"></p>
          </div>
          <h2 className="confirm__subtitle">What happens next</h2>
          <ol className="next-list">
            <li>Keep the reference shown above for your records</li>
            <li>A personal review by the Auto Scrap Removal team</li>
            <li>A conversation about the offer and pickup</li>
          </ol>
          <p className="note-box">This is not a confirmed offer or pickup booking. Our team will agree on any offer and pickup arrangements with you.</p>
          <Link to="/" className="btn btn--primary btn--form">Back to home <span className="icon icon--ne" aria-hidden="true"></span></Link>
        </section>
      </div>

    </div>
  </main>

  <footer className="quote-footer">
    <div className="quote-container">
      <p>Your information is used to review your request and coordinate service.</p>
    </div>
  </footer>

  
    </div>
  );
}
