import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";

export const Route = createFileRoute("/thank-you")({
  validateSearch: z.object({ ref: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Thank you — Auto Scrap Removal" },
      { name: "description", content: "Your enquiry was received. Keep your reference number for when we call." },
      { property: "og:title", content: "Thank you — Auto Scrap Removal" },
      { property: "og:description", content: "Your enquiry was received. Keep your reference number for when we call." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
  const { ref } = Route.useSearch();
  const [reference, setReference] = useState(ref ?? "");
  useEffect(() => {
    if (ref) return;
    try {
      setReference(sessionStorage.getItem("enquiryRef") || "");
    } catch {
      /* ignore */
    }
  }, [ref]);
  return (
    <div className="quote-page">
      <a className="skip-link" href="#main">Skip to main content</a>
  <header className="quote-header">
    <div className="quote-container quote-header__inner">
      <Link to="/" className="logo official-brand" aria-label="Auto Scrap Removal home"><img src="/favicon.png" alt="Auto Scrap Removal" width="64" height="64" /><span className="official-brand__name">AUTO SCRAP<span>REMOVAL</span></span></Link>
    </div>
  </header>
  <main id="main" className="quote-workspace">
    <div className="quote-container">
      <section className="confirm__card">
        <p className="badge">ENQUIRY RECEIVED</p>
        <h1 className="confirm__title">Thank you. We’ll take it from here.</h1>
        <p className="confirm__text">Your request is saved. A person will review it and contact you. This is not a confirmed offer or pickup booking, and we do not give instant prices.</p>
        <div className="reference">
          <p className="reference__label">YOUR ENQUIRY REFERENCE</p>
          <p className="reference__code" id="confirm-ref">{reference || "See your form receipt"}</p>
        </div>
        <Link to="/" className="btn btn--primary btn--form">Back to home</Link>
      </section>
    </div>
  </main>
  
    </div>
  );
}
