import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
  "meta": [
    {
      "title": "Privacy policy — Auto Scrap Removal"
    },
    {
      "name": "description",
      "content": "How Auto Scrap Removal collects, uses and protects the personal information you share in an enquiry."
    },
    {
      "property": "og:title",
      "content": "Privacy policy — Auto Scrap Removal"
    },
    {
      "property": "og:description",
      "content": "How Auto Scrap Removal collects, uses and protects the personal information you share in an enquiry."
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
  component: Page,
});

function Page() {
  return (
    <SiteLayout>
      <main id="main">
    <section className="page-intro" aria-labelledby="page-title">
      <div className="container stack stack--sub">
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumb">
            <li><Link to="/">Home</Link></li>
            <li aria-current="page">Privacy policy</li>
          </ol>
        </nav>
        <p className="eyebrow eyebrow--sm">YOUR INFORMATION</p>
        <h1 className="display page-intro__title" id="page-title"><span className="line">Your details,</span> <span className="line">handled with care.</span></h1>
        <p className="page-intro__text">What we collect when you send an enquiry, why we need it, and the choices you have.</p>
      </div>
    </section>
    <section className="section--sub">
      <div className="container">
        <article className="prose">
          <p className="prose__meta">Last updated 8 December 2026 · Working draft pending legal review</p>

          <h2>Who we are</h2>
          <p>Auto Scrap Removal (“we”, “us”) reviews enquiries from people in Ontario, Canada who want to sell or remove a vehicle. This notice explains what personal information we collect when you submit an enquiry, why, and what your choices are.</p>

          <h2>What we collect</h2>
          <ul>
            <li><strong>Vehicle details:</strong> service requested, year, make, model, ownership / permit availability, condition, whether it is drivable, optional mileage and your notes.</li>
            <li><strong>Contact details:</strong> your name, phone number and preferred contact method (Phone or WhatsApp).</li>
            <li><strong>Pickup details:</strong> the Ontario postal code where your vehicle is parked. Additional pickup arrangements are discussed when we follow up.</li>
            <li><strong>Photos:</strong> new enquiries do not request photo uploads. Photos from earlier enquiries remain accessible only to authorised staff.</li>
            <li><strong>Technical data:</strong> your browser’s user-agent string and a one-way hash of your IP address, used only to detect abuse. We do not store your raw IP address.</li>
          </ul>

          <h2>Why we collect it</h2>
          <p>We use this information only to review your vehicle, contact you about a possible offer, arrange pickup if you accept, keep a record of our dealings with you, and protect the service from spam and misuse. Submitting an enquiry is not a confirmed offer or pickup booking.</p>

          <h2>Who can see it</h2>
          <p>Enquiries are visible to authorised Auto Scrap Removal team members through a password-protected dashboard. We do not sell your information. We do not use advertising or analytics trackers on this website. We may disclose information where required by law.</p>

          <h2>How long we keep it</h2>
          <p>We keep enquiries for up to 24 months, then delete them together with any photos, unless we are legally required to keep a record longer.</p>

          <h2>How we protect it</h2>
          <p>Connections are encrypted in transit, staff sign-in uses hashed passwords and expiring sessions, uploaded photos are stored outside the public website and are available only to signed-in staff, and staff actions on enquiries are logged.</p>

          <h2>Cookies</h2>
          <p>Visitors do not receive cookies. A single strictly necessary cookie is set only when Auto Scrap Removal staff sign in to the dashboard.</p>

          <h2>Your choices</h2>
          <p>You may ask to see, correct or delete the personal information we hold about you, or withdraw your consent to be contacted, by quoting your enquiry reference when you contact us (see the <Link to="/contact">contact page</Link>). You may also contact the Office of the Privacy Commissioner of Canada if you have a concern we have not resolved.</p>
        </article>
      </div>
    </section>
  </main>
    </SiteLayout>
  );
}
