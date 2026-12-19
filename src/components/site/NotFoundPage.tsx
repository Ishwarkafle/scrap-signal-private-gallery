import { Link } from "@tanstack/react-router";

export function NotFoundPage() {
  return (
    <main id="main" className="not-found">
    <div className="container stack">
      <Link className="logo" to="/" aria-label="Auto Scrap Removal home">Auto Scrap Removal</Link>
      <p className="eyebrow">404</p>
      <h1 className="display page-intro__title">We couldn’t find that page.</h1>
      <p className="page-intro__text">The link may be out of date. Head back home, or start an enquiry and our team will take it from there.</p>
      <p className="not-found__actions">
        <Link className="btn btn--primary" to="/">Back to home</Link>
        <Link to="/quote" className="btn btn--secondary">Request a quote</Link>
      </p>
    </div>
  </main>
  );
}
