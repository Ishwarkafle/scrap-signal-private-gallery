import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { siteImages } from "@/lib/site-images";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How it works — Auto Scrap Removal" },
      { name: "description", content: "No accounts, no automated price promises. Just the details we need to review your car and help you move forward." },
      { property: "og:title", content: "How it works — Auto Scrap Removal" },
      { property: "og:description", content: "No accounts, no automated price promises. Just the details we need to review your car and help you move forward." },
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
          current="How it works"
          eyebrow="SIMPLE BY DESIGN"
          title={<>Three steps.<br />One clear process.</>}
          description="No accounts, no automated price promises. Just the details we need to review your car and help you move forward."
          image={siteImages.hero}
        />

        <section className="section--sub" aria-label="The three steps">
          <div className="container">
            <ol className="row-list">
              <li className="row row--step"><span className="row__num" aria-hidden="true">01</span><div className="row__body"><h2 className="row__title">Tell us about your vehicle</h2><p className="row__text">Start with your Ontario postal code, then share your car’s year, make, model and condition. Finish with your name and phone number.</p></div></li>
              <li className="row row--step"><span className="row__num" aria-hidden="true">02</span><div className="row__body"><h2 className="row__title">Speak with our team</h2><p className="row__text">We review your enquiry manually and contact you through your preferred channel. We’ll discuss an offer and answer your questions.</p></div></li>
              <li className="row row--step"><span className="row__num" aria-hidden="true">03</span><div className="row__body"><h2 className="row__title">Agree on the pickup details</h2><p className="row__text">Once you accept an offer, our team contacts you to agree on a pickup date, time and access details. The schedule is confirmed with you, not booked online.</p></div></li>
            </ol>
          </div>
        </section>

        <figure className="photo-band"><img src={siteImages.truckPortrait.url} alt={siteImages.truckPortrait.alt} width={siteImages.truckPortrait.width} height={siteImages.truckPortrait.height} loading="lazy" /><figcaption>Confirmed with you, never auto-booked</figcaption></figure>

        <section className="section--sub section--tint" aria-labelledby="before-title">
          <div className="container stack stack--sub">
            <p className="eyebrow">BEFORE YOU HIT SEND</p>
            <h2 className="display sub-title" id="before-title">The useful details.</h2>
            <p className="sub-lead">Have your Ontario postal code, car details and phone number ready. No email, VIN, street address or photos needed.</p>
            <p className="sub-note">Submitting a request does not create a confirmed offer or pickup booking.</p>
          </div>
        </section>

        <section className="banner banner--sub" aria-labelledby="banner-title">
          <div className="container banner__inner">
            <div><p className="banner__eyebrow">START WITH THE DETAILS</p><h2 className="banner__title" id="banner-title">A clear next step.<br />A real person.</h2></div>
            <div className="banner__action"><p className="banner__text">No account. No automated valuation.</p><Link to="/quote" className="btn btn--primary btn--large">Request a quote <span className="icon icon--ne" aria-hidden="true"></span></Link></div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
