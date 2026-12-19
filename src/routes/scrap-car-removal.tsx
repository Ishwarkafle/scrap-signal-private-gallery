import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { siteImages } from "@/lib/site-images";

export const Route = createFileRoute("/scrap-car-removal")({
  head: () => ({
    meta: [
      { title: "Scrap car removal — Auto Scrap Removal" },
      { name: "description", content: "Tell us about your end-of-life vehicle. Our team will review the details, discuss an offer and coordinate removal if you decide to proceed." },
      { property: "og:title", content: "Scrap car removal — Auto Scrap Removal" },
      { property: "og:description", content: "Tell us about your end-of-life vehicle. Our team will review the details, discuss an offer and coordinate removal if you decide to proceed." },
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
          current="Scrap car removal"
          eyebrow="SCRAP CAR REMOVAL"
          title={<>Time to clear<br />the driveway?</>}
          description="Tell us about your end-of-life vehicle. Our team will review the details, discuss an offer and coordinate removal if you decide to proceed."
          image={siteImages.driveway}
          service="scrap-car-removal"
        />

        <section className="section--sub" aria-labelledby="overview-title">
          <div className="container">
            <div className="overview">
              <figure className="overview__media"><img src={siteImages.truckPortrait.url} alt={siteImages.truckPortrait.alt} width={siteImages.truckPortrait.width} height={siteImages.truckPortrait.height} loading="lazy" /></figure>
              <div className="overview__body">
                <p className="eyebrow eyebrow--sm">A PERSONAL REVIEW</p>
                <h2 className="display overview__title" id="overview-title"><span className="line">A car with a past.</span> <span className="line">A plan for what’s next.</span></h2>
                <p className="overview__text">Every vehicle and location is different. These details help us understand yours.</p>
                <ul className="checklist"><li>Year, make, model and current condition</li><li>Whether the vehicle is drivable</li><li>Ontario postal code for the vehicle’s location</li><li>Your name, phone number and optional vehicle notes</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section--sub section--tint" aria-labelledby="after-title">
          <div className="container stack stack--sub">
            <p className="eyebrow">AFTER YOU ENQUIRE</p>
            <h2 className="display sub-title" id="after-title">What happens next?</h2>
            <ol className="mini-steps">
              <li className="mini-step"><span className="row__num">01</span><h3 className="mini-step__title">Manual assessment</h3><p className="mini-step__text">We review the vehicle information you provide.</p></li>
              <li className="mini-step"><span className="row__num">02</span><h3 className="mini-step__title">A conversation</h3><p className="mini-step__text">We contact you to discuss the offer and any conditions.</p></li>
              <li className="mini-step"><span className="row__num">03</span><h3 className="mini-step__title">Agreed pickup</h3><p className="mini-step__text">If accepted, our team arranges free towing with you.</p></li>
            </ol>
          </div>
        </section>

        <figure className="photo-band"><img src={siteImages.recycling.url} alt={siteImages.recycling.alt} width={siteImages.recycling.width} height={siteImages.recycling.height} loading="lazy" /><figcaption>One clear next step</figcaption></figure>

        <section className="banner banner--sub" aria-labelledby="banner-title">
          <div className="container banner__inner">
            <div><p className="banner__eyebrow">READY TO CLEAR THE SPACE?</p><h2 className="banner__title" id="banner-title">Let's find your car's<br />next chapter.</h2></div>
            <div className="banner__action"><p className="banner__text">A few details from you. A personal review from us.</p><Link to="/quote" search={{ service: "scrap-car-removal" }} className="btn btn--primary btn--large">Request a quote <span className="icon icon--ne" aria-hidden="true"></span></Link></div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
