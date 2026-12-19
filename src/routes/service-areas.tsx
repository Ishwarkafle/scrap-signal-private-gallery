import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { siteImages } from "@/lib/site-images";
import { ServiceAreaMap } from "@/components/site/ServiceAreaMap";

export const Route = createFileRoute("/service-areas")({
  head: () => ({
    meta: [
      { title: "Service areas — Auto Scrap Removal" },
      { name: "description", content: "Toronto focused. Ontario wide. Share your vehicle’s location and our team will confirm service availability before arranging pickup." },
      { property: "og:title", content: "Service areas — Auto Scrap Removal" },
      { property: "og:description", content: "Toronto focused. Ontario wide. Share your vehicle’s location and our team will confirm service availability before arranging pickup." },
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
          current="Service areas"
          eyebrow="ONTARIO, CANADA"
          title={<>Toronto focused.<br />Ontario wide.</>}
          description="Share your vehicle’s location. Our team will confirm service availability and any conditions before arranging pickup."
          image={siteImages.used}
        />

        <section className="section--sub" aria-label="Where we operate">
          <div className="container">
            <div className="info-grid">
              <article className="info-card"><p className="eyebrow eyebrow--sm">PRIMARY MARKET</p><h2 className="area-title">Toronto & the GTA</h2><p className="area-text">Our primary service market. Include your postal code and access details so we can review your location.</p><ul className="city-chips"><li className="pill">Toronto</li><li className="pill">Mississauga</li><li className="pill">Brampton</li><li className="pill">Vaughan</li><li className="pill">Markham</li><li className="pill">Oshawa</li></ul></article>
              <article className="info-card"><p className="eyebrow eyebrow--sm">SURROUNDING AREAS</p><h2 className="area-title">Across Ontario</h2><p className="area-text">Tell us where your car is located. Availability, access requirements and any conditions are confirmed by our team.</p><Link to="/contact" className="text-link">Ask about your location <span className="icon icon--ne" aria-hidden="true"></span></Link></article>
            </div>
          </div>
        </section>

        <div className="container"><ServiceAreaMap /></div>

        <figure className="photo-band"><img src={siteImages.hero.url} alt={siteImages.hero.alt} width={siteImages.hero.width} height={siteImages.hero.height} loading="lazy" /><figcaption>Local pickup, confirmed by our team</figcaption></figure>

        <section className="section--sub section--tint" aria-labelledby="location-title">
          <div className="container stack stack--sub">
            <p className="eyebrow">LOCATION DETAILS</p>
            <h2 className="display sub-title" id="location-title"><span className="line">Location matters.</span> <span className="line">We’ll work through the details.</span></h2>
            <h3 className="qa-question">Not sure if your location is covered?</h3><p className="qa-answer">Include your Ontario city and postal code in your request. We’ll confirm availability with you.</p>
            <h3 className="qa-question">Is pickup confirmed when I submit?</h3><p className="qa-answer">No. Our team contacts you first, then agrees and records the pickup arrangements.</p>
          </div>
        </section>

        <section className="banner banner--sub" aria-labelledby="banner-title">
          <div className="container banner__inner">
            <div><p className="banner__eyebrow">SEND YOUR POSTAL CODE</p><h2 className="banner__title" id="banner-title">Let's see what's<br />possible.</h2></div>
            <div className="banner__action"><p className="banner__text">We'll confirm coverage when we review your request.</p><Link to="/quote" className="btn btn--primary btn--large">Request a quote <span className="icon icon--ne" aria-hidden="true"></span></Link></div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
