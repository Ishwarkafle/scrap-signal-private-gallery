import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { customerReviews, reviewSummary } from "@/lib/customer-reviews";

const total = customerReviews.length;

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="review-stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} className={index < rating ? "is-filled" : ""} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}

export function ReviewsSection() {
  const rootRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const visibleReviews = Array.from({ length: Math.min(3, total) }, (_, offset) => {
    const index = (current + offset) % total;
    return { review: customerReviews[index], index };
  }).filter((item): item is { review: (typeof customerReviews)[number]; index: number } => item.review !== undefined);

  const previous = () => setCurrent((value) => (value - 1 + total) % total);
  const next = () => setCurrent((value) => (value + 1) % total);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView || reduceMotion || total < 2) return;
    const timer = window.setInterval(() => {
      setCurrent((value) => (value + 1) % total);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [playing, inView, reduceMotion]);

  return (
    <section ref={rootRef} className="reviews-section reviews-section--light" id="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <div className="reviews-clean__heading">
          <div>
            <p className="eyebrow">CUSTOMER REVIEWS · TORONTO &amp; THE GTA</p>
            <h2 className="display" id="reviews-title">
              Good people.
              <br />
              <span>Great experiences.</span>
            </h2>
            <p className="reviews-clean__intro">
              Don't just take our word for it. Here's what local drivers say about working with us.
            </p>
          </div>
          <div className="reviews-clean__rating" aria-label={`${reviewSummary.average} out of 5 from ${reviewSummary.count} customer reviews`}>
            <span className="reviews-clean__rating-score">{reviewSummary.average}</span>
            <div>
              <StarRating rating={5} />
            </div>
          </div>
        </div>

        <div className="reviews-clean__carousel" role="region" aria-roledescription="carousel" aria-label="Customer reviews">
          <div className="reviews-clean__cards" aria-live={playing ? "off" : "polite"}>
            {visibleReviews.map(({ review, index }) => (
              <article className="reviews-clean__card" key={`${review.name}-${index}`}>
                <div className="reviews-clean__card-top">
                  <StarRating rating={review.rating} />
                  <span className="reviews-clean__quote-mark" aria-hidden="true">“</span>
                </div>
                <blockquote>
                  <p>“{review.quote}”</p>
                </blockquote>
                <footer className="reviews-clean__person">
                  <span className="reviews-clean__avatar" aria-hidden="true">
                    {review.name.split(" ").map((part) => part.charAt(0)).join("")}
                  </span>
                  <span className="reviews-clean__person-details">
                    <cite>{review.name}</cite>
                    <span>{review.location}</span>
                  </span>
                  <span className="reviews-clean__service">{review.service}</span>
                </footer>
              </article>
            ))}
          </div>

          <div className="reviews-clean__controls">
            <p><strong>{String(current + 1).padStart(2, "0")}</strong> / {String(total).padStart(2, "0")} <span>customer stories</span></p>
            <div className="reviews-clean__actions">
              <button type="button" onClick={previous} aria-label="Previous reviews">←</button>
              {!reduceMotion && (
                <button
                  type="button"
                  className="reviews-clean__play"
                  onClick={() => setPlaying((value) => !value)}
                  aria-label={playing ? "Pause automatic rotation" : "Resume automatic rotation"}
                  aria-pressed={!playing}
                >
                  {playing ? "Ⅱ" : "▶"}
                </button>
              )}
              <button type="button" onClick={next} aria-label="Next reviews">→</button>
            </div>
          </div>
        </div>

        <div className="reviews-clean__footer">
          <p><span aria-hidden="true">✦</span> Real feedback from real customers across the GTA.</p>
          <Link to="/quote" className="btn btn--accent">
            Get an offer for your car <span className="icon icon--ne" aria-hidden="true"></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
