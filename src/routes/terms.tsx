import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
  "meta": [
    {
      "title": "Terms of use — Auto Scrap Removal"
    },
    {
      "name": "description",
      "content": "The terms that apply when you use the Auto Scrap Removal website and submit a vehicle enquiry."
    },
    {
      "property": "og:title",
      "content": "Terms of use — Auto Scrap Removal"
    },
    {
      "property": "og:description",
      "content": "The terms that apply when you use the Auto Scrap Removal website and submit a vehicle enquiry."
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
            <li aria-current="page">Terms of use</li>
          </ol>
        </nav>
        <p className="eyebrow eyebrow--sm">THE SMALL PRINT</p>
        <h1 className="display page-intro__title" id="page-title"><span className="line">Clear terms.</span> <span className="line">No surprises.</span></h1>
        <p className="page-intro__text">What an enquiry means, what we ask of you, and what you can expect from us.</p>
      </div>
    </section>
    <section className="section--sub">
      <div className="container">
        <article className="prose">
          <p className="prose__meta">Last updated 8 December 2026 · Working draft pending legal review</p>

          <h2>About these terms</h2>
          <p>These terms apply when you use this website and submit an enquiry to Auto Scrap Removal. By submitting an enquiry you confirm you have read them and our <Link to="/privacy">privacy notice</Link>.</p>

          <h2>An enquiry is not an offer</h2>
          <p>Every enquiry is reviewed by a person. Submitting one does not create a confirmed offer, price, sale or pickup booking. Any offer and any pickup arrangement are agreed directly between you and our team.</p>

          <h2>Information you give us</h2>
          <p>Please give accurate details about the vehicle and your contact information, and only submit a vehicle you are legally entitled to sell or dispose of. An offer may change or be withdrawn if the vehicle differs from what you described.</p>

          <h2>Photos and uploads</h2>
          <p>Upload only photographs of the vehicle. Please avoid images of documents, licence plates of other vehicles, people or other personal information.</p>

          <h2>Service area</h2>
          <p>We are focused on Toronto and serve communities across Ontario. Availability and any conditions are confirmed by our team for your location.</p>

          <h2>Acceptable use</h2>
          <p>Do not misuse this website, including by submitting false or abusive enquiries, attempting to gain unauthorised access, or interfering with its operation.</p>

          <h2>Liability</h2>
          <p>This website and its content are provided “as is”. To the extent permitted by law, Auto Scrap Removal is not liable for losses arising from your use of the website itself. Nothing in these terms limits rights you have under Ontario or Canadian consumer law.</p>

          <h2>Changes and governing law</h2>
          <p>We may update these terms; the date above shows the latest version. They are governed by the laws of Ontario and the federal laws of Canada applicable there.</p>
        </article>
      </div>
    </section>
  </main>
    </SiteLayout>
  );
}
