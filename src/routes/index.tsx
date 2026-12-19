import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { initServiceFilters } from "@/lib/home-filters";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ReviewsSection } from "@/components/site/ReviewsSection";
import { ServiceAreaMap } from "@/components/site/ServiceAreaMap";
import { siteImages } from "@/lib/site-images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sell your scrap car for cash — Auto Scrap Removal | Toronto & GTA" },
      {
        name: "description",
        content: "Auto Scrap Removal buys scrap, junk, accident-damaged and used cars in Toronto and the GTA. Send your details. A person calls you back with an offer. No instant prices.",
      },
      { property: "og:title", content: "Sell your scrap car for cash — Auto Scrap Removal | Toronto & GTA" },
      {
        property: "og:description",
        content: "Auto Scrap Removal buys scrap, junk, accident-damaged and used cars in Toronto and the GTA. Send your details. A person calls you back with an offer. No instant prices.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Auto Scrap Removal",
        description: "Scrap car removal and car buying in Toronto and the GTA. A person reviews every enquiry and calls back with an offer.",
        telephone: "+1-289-768-0609",
        areaServed: ["Toronto", "Greater Toronto Area", "Ontario"],
        url: "/",
      }),
    }],
  }),
  component: Page,
});

function Page() {
  useEffect(() => initServiceFilters(), []);

  return (
    <SiteLayout>
      <main id="main">
        <section className="home-hero on-dark" aria-labelledby="hero-title">
          <img
            className="home-hero__image"
            src={siteImages.hero.url}
            alt={siteImages.hero.alt}
            width={siteImages.hero.width}
            height={siteImages.hero.height}
            fetchPriority="high"
          />
          <div className="home-hero__shade" aria-hidden="true"></div>
          <div className="container home-hero__content">
            <div className="home-hero__copy">
              <p className="home-hero__eyebrow"><span>Toronto</span> / GTA / Surrounding areas</p>
              <h1 className="home-hero__title" id="hero-title">Old car.<br /><span>Real value.</span></h1>
              <p className="home-hero__lead">Scrap, damaged, non-running or simply unwanted. Get a personal cash offer and free towing with your agreed pickup. 10+ years of experience, right here in Toronto and the GTA.</p>
              <div className="home-hero__actions">
                <Link to="/quote" className="btn btn--accent btn--large">Get my offer <span className="icon icon--ne" aria-hidden="true"></span></Link>
                <a className="btn btn--ghost btn--large" href="tel:+12897680609">Call (289) 768-0609</a>
              </div>
              <ul className="home-hero__checks" aria-label="What to expect">
                <li><span className="icon icon--check" aria-hidden="true"></span>Free towing</li>
                <li><span className="icon icon--check" aria-hidden="true"></span>10+ years of experience</li>
                <li><span className="icon icon--check" aria-hidden="true"></span>No photos or VIN needed</li>
              </ul>
            </div>
            <aside className="home-hero__card" aria-label="Vehicles we buy">
              <p className="home-hero__card-label">WHAT'S PARKED OUTSIDE?</p>
              <p className="home-hero__card-title">Running.<br />Wrecked.<br />Not moving.</p>
              <p className="home-hero__card-text">Start with the year, make and model. We'll take it from there.</p>
              <Link to="/services" className="home-hero__card-link">See what we buy <span className="icon icon--right" aria-hidden="true"></span></Link>
            </aside>
          </div>
          <div className="container home-hero__foot">
            <p><span>01</span> Start with your location</p>
            <p><span>02</span> Tell us about the car</p>
            <p><span>03</span> Leave your name & phone</p>
          </div>
        </section>

        <section className="makes-strip" aria-label="Common makes">
          <div className="container makes-strip__inner">
            <p className="makes-strip__label">ANY MAKE.<br />ANY MODEL.</p>
            <div className="makes-row" id="makes-row">
              <span className="make-tile">Acura</span><span className="make-tile">Audi</span><span className="make-tile">BMW</span><span className="make-tile">Cadillac</span><span className="make-tile">Chevrolet</span><span className="make-tile">Chrysler</span><span className="make-tile">Dodge</span><span className="make-tile">Ford</span><span className="make-tile">GMC</span><span className="make-tile">Honda</span><span className="make-tile">Hyundai</span><span className="make-tile">Toyota</span>
            </div>
          </div>
        </section>

        <section className="section manifesto" aria-labelledby="manifesto-title">
          <div className="container manifesto__grid">
            <div>
              <p className="eyebrow">10+ YEARS OF EXPERIENCE · TORONTO &amp; THE GTA</p>
              <h2 className="display manifesto__title" id="manifesto-title">A real person.<br />Not a pricing robot.</h2>
            </div>
            <div className="manifesto__body">
              <p>Every car has a different story. So does every offer. We look at the condition, location and details you share, then contact you directly.</p>
              <p>No street address, email, VIN or photo uploads to slow you down. Start with your postal code and get a clear conversation about your car’s value and free towing.</p>
              <Link to="/how-it-works" className="text-link">How the process works <span className="icon icon--ne" aria-hidden="true"></span></Link>
            </div>
          </div>
        </section>

        <section className="section services-section" aria-labelledby="services-title">
          <div className="container stack">
            <div className="services-section__heading">
              <div className="section-heading">
                <p className="eyebrow">WHAT WE BUY</p>
                <h2 className="display section-title" id="services-title">Whatever's parked outside,<br />start here.</h2>
              </div>
              <p>From a daily driver to a car that hasn't moved in years. Choose the closest fit — we'll help with the rest.</p>
            </div>
            <div className="pills service-filters" id="service-filters" role="group" aria-label="Filter services">
              <button type="button" className="pill is-active" data-filter="all" aria-pressed="true">All vehicles</button>
              <button type="button" className="pill" data-filter="scrap-car-removal" aria-pressed="false">Scrap</button>
              <button type="button" className="pill" data-filter="cash-for-cars" aria-pressed="false">Cash for cars</button>
              <button type="button" className="pill" data-filter="junk-car-removal" aria-pressed="false">Junk</button>
              <button type="button" className="pill" data-filter="accident-damaged-car-removal" aria-pressed="false">Accident-damaged</button>
              <button type="button" className="pill" data-filter="used-car-buying" aria-pressed="false">Used</button>
              <button type="button" className="pill" data-filter="other-services" aria-pressed="false">Other</button>
            </div>
            <div className="service-gallery" id="service-cards">
              <article className="service-panel service-panel--wide" data-service="scrap-car-removal">
                <Link to="/services/$service" params={{ service: "scrap-car-removal" }} className="service-panel__link">
                  <figure className="service-panel__media"><img src={siteImages.truckPortrait.url} alt={siteImages.truckPortrait.alt} width={siteImages.truckPortrait.width} height={siteImages.truckPortrait.height} loading="lazy" /></figure>
                  <div className="service-panel__body"><span className="service-panel__num">01 / SCRAP</span><h3>Scrap car removal</h3><p>End-of-life vehicles collected after we agree an offer with you.</p><span className="service-panel__arrow"><span className="icon icon--ne" aria-hidden="true"></span></span></div>
                </Link>
              </article>
              <article className="service-panel service-panel--wide" data-service="cash-for-cars">
                <Link to="/services/$service" params={{ service: "cash-for-cars" }} className="service-panel__link">
                  <figure className="service-panel__media"><img src={siteImages.used.url} alt={siteImages.used.alt} width={siteImages.used.width} height={siteImages.used.height} loading="lazy" /></figure>
                  <div className="service-panel__body"><span className="service-panel__num">02 / CASH</span><h3>Cash for cars</h3><p>Running or not, we review the car and call you with a cash offer.</p><span className="service-panel__arrow"><span className="icon icon--ne" aria-hidden="true"></span></span></div>
                </Link>
              </article>
              <article className="service-panel" data-service="junk-car-removal">
                <Link to="/services/$service" params={{ service: "junk-car-removal" }} className="service-panel__link">
                  <figure className="service-panel__media"><img src={siteImages.driveway.url} alt={siteImages.driveway.alt} width={siteImages.driveway.width} height={siteImages.driveway.height} loading="lazy" /></figure>
                  <div className="service-panel__body"><span className="service-panel__num">03 / JUNK</span><h3>Junk car removal</h3><p>Clear space. We look at access and condition before we commit.</p><span className="service-panel__arrow"><span className="icon icon--ne" aria-hidden="true"></span></span></div>
                </Link>
              </article>
              <article className="service-panel" data-service="accident-damaged-car-removal">
                <Link to="/services/$service" params={{ service: "accident-damaged-car-removal" }} className="service-panel__link">
                  <figure className="service-panel__media"><img src={siteImages.accident.url} alt={siteImages.accident.alt} width={siteImages.accident.width} height={siteImages.accident.height} loading="lazy" /></figure>
                  <div className="service-panel__body"><span className="service-panel__num">04 / DAMAGED</span><h3>Accident-damaged cars</h3><p>Tell us what was hit and whether the car still rolls or steers.</p><span className="service-panel__arrow"><span className="icon icon--ne" aria-hidden="true"></span></span></div>
                </Link>
              </article>
              <article className="service-panel" data-service="used-car-buying">
                <Link to="/services/$service" params={{ service: "used-car-buying" }} className="service-panel__link">
                  <figure className="service-panel__media"><img src={siteImages.hero.url} alt={siteImages.hero.alt} width={siteImages.hero.width} height={siteImages.hero.height} loading="lazy" /></figure>
                  <div className="service-panel__body"><span className="service-panel__num">05 / USED</span><h3>Used car buying</h3><p>If it still drives, mileage and condition may put it above scrap.</p><span className="service-panel__arrow"><span className="icon icon--ne" aria-hidden="true"></span></span></div>
                </Link>
              </article>
              <article className="service-panel" data-service="other-services">
                <Link to="/services/$service" params={{ service: "other-services" }} className="service-panel__link">
                  <figure className="service-panel__media"><img src={siteImages.recycling.url} alt={siteImages.recycling.alt} width={siteImages.recycling.width} height={siteImages.recycling.height} loading="lazy" /></figure>
                  <div className="service-panel__body"><span className="service-panel__num">06 / OTHER</span><h3>Not sure what fits?</h3><p>Send the details and we will advise on the best next step.</p><span className="service-panel__arrow"><span className="icon icon--ne" aria-hidden="true"></span></span></div>
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="process-section on-dark" aria-labelledby="process-title">
          <div className="container process-section__grid">
            <div className="process-section__intro">
              <p className="eyebrow">HOW IT WORKS</p>
              <h2 className="display" id="process-title">Four steps.<br /><span>Zero runaround.</span></h2>
              <p>You always know the next step — and who you're dealing with.</p>
              <Link to="/quote" className="btn btn--accent">Start a request <span className="icon icon--ne" aria-hidden="true"></span></Link>
            </div>
            <ol className="process-list">
              <li><span className="process-list__num">01</span><div><h3>Send your details</h3><p>Start with your postal code, add the car’s year, make, model and condition, then your name and phone.</p></div><span className="process-list__tag">ABOUT A MINUTE</span></li>
              <li><span className="process-list__num">02</span><div><h3>We review and call</h3><p>A person reads the request and contacts you. No automated valuation.</p></div><span className="process-list__tag">HUMAN REVIEW</span></li>
              <li><span className="process-list__num">03</span><div><h3>Agree an offer</h3><p>If the numbers work, we confirm the terms before anyone is sent.</p></div><span className="process-list__tag">YOUR CALL</span></li>
              <li><span className="process-list__num">04</span><div><h3>We pick it up</h3><p>Free towing is arranged with your agreed pickup. Submitting the form is not a booking.</p></div><span className="process-list__tag">CONFIRMED WITH YOU</span></li>
            </ol>
          </div>
        </section>

        <section className="section photo-break" aria-labelledby="photo-break-title">
          <div className="container photo-break__frame">
            <img src={siteImages.recycling.url} alt={siteImages.recycling.alt} width={siteImages.recycling.width} height={siteImages.recycling.height} loading="lazy" />
            <div className="photo-break__content">
              <p className="eyebrow">A CLEAR WAY FORWARD</p>
              <h2 className="display" id="photo-break-title">Clear the car.<br />Clear your head.</h2>
              <p>From the first detail to the agreed pickup, you always know what comes next.</p>
              <Link to="/scrap-car-removal" className="text-link">More about scrap removal <span className="icon icon--ne" aria-hidden="true"></span></Link>
            </div>
            <p className="photo-break__caption">TORONTO / GTA / ONTARIO</p>
          </div>
        </section>

        <ReviewsSection />

        <ServiceAreaMap variant="home" />

        <section className="section faq-section" aria-labelledby="faq-title">
          <div className="container faq-section__grid">
            <div className="faq-section__intro">
              <p className="eyebrow">THE STRAIGHT ANSWERS</p>
              <h2 className="display" id="faq-title">Before you<br />hit send.</h2>
              <p>Still wondering about something?</p>
              <a className="text-link" href="https://wa.me/12897680609" target="_blank" rel="noopener noreferrer">Ask us on WhatsApp <span className="icon icon--ne" aria-hidden="true"></span></a>
            </div>
            <div className="faq">
              <details className="faq__item"><summary className="faq__q">Is towing free?<span className="faq__toggle" aria-hidden="true"></span></summary><p className="faq__a">Yes. We arrange free towing with your agreed vehicle pickup. We confirm coverage, the offer and collection details with you first.</p></details>
              <details className="faq__item" open><summary className="faq__q">Will I get an instant price?<span className="faq__toggle" aria-hidden="true"></span></summary><p className="faq__a">No. This is not a price calculator. A person reviews your vehicle details and contacts you with an offer.</p></details>
              <details className="faq__item"><summary className="faq__q">Is this a confirmed booking?<span className="faq__toggle" aria-hidden="true"></span></summary><p className="faq__a">No. Submitting a request is not a confirmed offer or pickup. We call you first.</p></details>
              <details className="faq__item"><summary className="faq__q">Do you take cars that do not run?<span className="faq__toggle" aria-hidden="true"></span></summary><p className="faq__a">Yes. Tell us the condition, whether it rolls, and how we would reach it.</p></details>
              <details className="faq__item"><summary className="faq__q">Do I need the vehicle permit?<span className="faq__toggle" aria-hidden="true"></span></summary><p className="faq__a">Have it ready if you have it. If you do not, say so on the form and we will tell you what we need before pickup.</p></details>
            </div>
          </div>
        </section>

        <section className="banner" aria-labelledby="banner-title">
          <div className="container banner__inner">
            <div><p className="banner__eyebrow">READY WHEN YOU ARE</p><h2 className="banner__title" id="banner-title">Let's get that car<br />off your mind.</h2></div>
            <div className="banner__action"><p className="banner__text">Send the details. A real person will call you.</p><Link to="/quote" className="btn btn--primary btn--large">Get an offer <span className="icon icon--ne" aria-hidden="true"></span></Link></div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
