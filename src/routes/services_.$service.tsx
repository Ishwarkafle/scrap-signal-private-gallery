import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { isServiceSlug, serviceDetails } from "@/lib/service-details";

export const Route = createFileRoute("/services_/$service")({
  loader: ({ params }) => {
    if (!isServiceSlug(params.service)) throw notFound();
    return { slug: params.service };
  },
  head: ({ loaderData }) => {
    const detail = loaderData ? serviceDetails[loaderData.slug] : undefined;
    const title = detail ? `${detail.name} | Free towing — Auto Scrap Removal` : "Service not found — Auto Scrap Removal";
    return { meta: [
      { title }, { name: "description", content: detail?.intro ?? "Explore vehicle buying and removal services." },
      { property: "og:title", content: title }, { property: "og:description", content: detail?.intro ?? "Explore our services." },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  component: ServicePage,
  notFoundComponent: () => <SiteLayout><main id="main" className="section"><div className="container"><h1>Service not found</h1><Link to="/services">Explore our services</Link></div></main></SiteLayout>,
  errorComponent: () => <SiteLayout><main id="main" className="section"><div className="container"><h1>We couldn’t open this service.</h1><Link to="/services">Back to services</Link></div></main></SiteLayout>,
});

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const detail = serviceDetails[slug];
  const [first, second] = detail.title.split("\n");
  return <SiteLayout><main id="main">
    <PageHero current={detail.name} eyebrow={detail.eyebrow} title={<>{first}<br />{second}</>} description={detail.intro} image={detail.image} service={slug} />
    <section className="service-proof" aria-label="Why choose us"><div className="container service-proof__inner"><p><strong>10+</strong><span>years of experience</span></p><p><strong>FREE</strong><span>towing with agreed pickup</span></p><p><strong>LOCAL</strong><span>Toronto &amp; the GTA</span></p></div></section>
    <section className="section" aria-labelledby="vehicle-types-title"><div className="container service-detail-grid">
      <div><p className="eyebrow">IS THIS YOUR CAR?</p><h2 className="display" id="vehicle-types-title">Vehicles we consider.</h2><ul className="checklist">{detail.types.map((type) => <li key={type}>{type}</li>)}</ul></div>
      <div className="service-detail-card"><p className="eyebrow">WHAT WE NEED FROM YOU</p><h2>Just the car essentials.</h2><ul className="checklist">{detail.details.map((item) => <li key={item}>{item}</li>)}</ul><p>Postal code first. Name and phone last. No email, VIN or photos.</p><Link to="/quote" search={{ service: slug }} className="btn btn--primary">Get an offer for my car <span className="icon icon--ne" aria-hidden="true"></span></Link></div>
    </div></section>
    <section className="section section--tint"><div className="container service-detail-grid"><div><p className="eyebrow">HOW WE LOOK AT YOUR CAR</p><h2 className="display">Real details.<br />A personal offer.</h2></div><div><p className="sub-lead">{detail.explanation}</p><p className="sub-lead">We confirm the offer, coverage and pickup arrangements with you. Sending an enquiry is not a booking or an instant valuation.</p></div></div></section>
    <section className="banner"><div className="container banner__inner"><div><p className="banner__eyebrow">FREE TOWING. NO EXTRA RUNAROUND.</p><h2 className="banner__title">Let’s talk about<br />your car.</h2></div><div className="banner__action"><p className="banner__text">Your postal code, car details and phone number. That’s how it starts.</p><Link to="/quote" search={{ service: slug }} className="btn btn--primary btn--large">Request a quote <span className="icon icon--ne" aria-hidden="true"></span></Link></div></div></section>
  </main></SiteLayout>;
}
