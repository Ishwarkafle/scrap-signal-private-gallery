import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { siteImages } from "@/lib/site-images";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Auto Scrap Removal" },
      { name: "description", content: "Have a car to sell or remove? Send a quote request, or contact our team about an existing enquiry." },
      { property: "og:title", content: "Contact — Auto Scrap Removal" },
      { property: "og:description", content: "Have a car to sell or remove? Send a quote request, or contact our team about an existing enquiry." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout>
      <main id="main">
        <PageHero
          current="Contact"
          eyebrow="LET’S TALK"
          title={<>Your next step<br />starts here.</>}
          description="Have a car to sell or remove? Send a quote request, or contact our team about an existing enquiry."
          image={siteImages.truckPortrait}
        />

        <section className="section--sub" aria-label="Ways to get in touch">
          <div className="container">
            <div className="contact-grid">
              <article className="info-card"><p className="eyebrow eyebrow--sm">THE BEST PLACE TO START</p><h2 className="display contact-card__title">Request a vehicle review</h2><p className="contact-card__text">Give our team the details to assess your car and contact you about an offer.</p><Link to="/quote" className="btn btn--primary">Request a quote <span className="icon icon--ne" aria-hidden="true"></span></Link></article>
              <article className="info-card"><p className="eyebrow eyebrow--sm">DIRECT CONTACT</p><h2 className="display contact-card__title">Prefer a conversation?</h2><p className="contact-card__text" id="contact-intro">Reach our team directly. Please quote your enquiry reference if you have one.</p><ul className="contact-card__list"><li className="contact-card__item">WhatsApp · <a href="https://wa.me/12897680609" target="_blank" rel="noopener noreferrer">+1 (289) 768-0609</a></li><li className="contact-card__item">Phone · <a href="tel:+12897680609">+1 (289) 768-0609</a></li><li className="contact-card__item" data-contact="email">Email · Address to be confirmed</li></ul></article>
            </div>
          </div>
        </section>

        <figure className="photo-band"><img src={siteImages.driveway.url} alt={siteImages.driveway.alt} width={siteImages.driveway.width} height={siteImages.driveway.height} loading="lazy" /><figcaption>Tell us what's parked outside</figcaption></figure>

        <section className="section--sub section--tint" aria-labelledby="reference-title">
          <div className="container stack stack--sub"><p className="eyebrow eyebrow--sm">ALREADY SENT AN ENQUIRY?</p><h2 className="display sub-title" id="reference-title">Keep your reference handy.</h2><p className="sub-lead sub-lead--16">Your form receipt includes an enquiry reference. Share it when contacting our team so we can find your request.</p></div>
        </section>
      </main>
    </SiteLayout>
  );
}
