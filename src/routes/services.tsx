import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { siteImages } from "@/lib/site-images";
import { serviceDetails } from "@/lib/service-details";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Auto Scrap Removal" },
      { name: "description", content: "From an everyday used car to a vehicle at the end of its road, start with a personal review from Auto Scrap Removal." },
      { property: "og:title", content: "Services — Auto Scrap Removal" },
      { property: "og:description", content: "From an everyday used car to a vehicle at the end of its road, start with a personal review from Auto Scrap Removal." },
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
          current="Services"
          eyebrow="OUR SERVICES"
          title={<>Every car has<br />a next step.</>}
          description="Scrap, damaged, non-running or used. Get the details on what we buy, what we need to know and free towing with your agreed pickup."
          image={siteImages.truckPortrait}
        />

        <section className="section--sub" aria-label="All services">
          <div className="container">
            <ul className="row-list">
              {Object.entries(serviceDetails).map(([slug, detail], index) => <li className="row row--service" id={slug} key={slug}>
                <span className="row__num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <figure className="row__media"><img src={detail.image.url} alt={detail.image.alt} width={detail.image.width} height={detail.image.height} loading="lazy" /></figure>
                <div className="row__body"><h2 className="row__title">{detail.name}</h2><p className="row__text">{detail.intro}</p></div>
                <Link to="/services/$service" params={{ service: slug }} className="text-link row__link">Explore service<span className="visually-hidden"> about {detail.name.toLowerCase()}</span> <span className="icon icon--ne" aria-hidden="true"></span></Link>
              </li>)}
            </ul>
          </div>
        </section>

        <section className="banner banner--sub" aria-labelledby="banner-title">
          <div className="container banner__inner">
            <div><p className="banner__eyebrow">NOT SURE WHICH FITS?</p><h2 className="banner__title" id="banner-title">Start with the car.<br />We'll help with the rest.</h2></div>
            <div className="banner__action"><p className="banner__text">A few details from you. A personal review from us.</p><Link to="/quote" className="btn btn--primary btn--large">Request a quote <span className="icon icon--ne" aria-hidden="true"></span></Link></div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
