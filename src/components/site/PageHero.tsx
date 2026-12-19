import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

type PageHeroProps = {
  current: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
  service?: string;
};

export function PageHero({
  current,
  eyebrow,
  title,
  description,
  image,
  service,
}: PageHeroProps) {
  return (
    <section className="editorial-hero" aria-labelledby="page-title">
      <div className="container editorial-hero__grid">
        <div className="editorial-hero__copy">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li><Link to="/">Home</Link></li>
              <li aria-current="page">{current}</li>
            </ol>
          </nav>
          <p className="eyebrow eyebrow--sm">{eyebrow}</p>
          <h1 className="display editorial-hero__title" id="page-title">{title}</h1>
          <p className="editorial-hero__text">{description}</p>
          <Link
            to="/quote"
            search={service ? { service } : {}}
            className="btn btn--primary"
          >
            Request a quote <span className="icon icon--ne" aria-hidden="true"></span>
          </Link>
        </div>
        <figure className="editorial-hero__media">
          <img
            src={image.url}
            alt={image.alt}
            width={image.width}
            height={image.height}
            fetchPriority="high"
          />
          <figcaption>
            <span>Toronto & the GTA</span>
            <span>A personal review, every time</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
