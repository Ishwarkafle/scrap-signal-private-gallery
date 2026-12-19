import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { toggleTheme } from "@/lib/theme";

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    document.documentElement.classList.add("js");
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 960px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <div className="topline">
        <div className="container topline__inner">
          <p><span className="status-dot" aria-hidden="true"></span> Toronto & the GTA</p>
          <p className="topline__promise">A real person reviews every request.</p>
          <a href="tel:+12897680609">+1 (289) 768-0609</a>
        </div>
      </div>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="logo official-brand" aria-label="Auto Scrap Removal home">
            <img src="/favicon.png" alt="Auto Scrap Removal" width={64} height={64} /><span className="official-brand__name">AUTO SCRAP<span>REMOVAL</span></span>
          </Link>
          <nav className="primary-nav" aria-label="Main">
            <ul>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/how-it-works">How it works</Link></li>
              <li><Link to="/service-areas">Service areas</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>
          <div className="site-header__actions">
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Switch colour theme">
              <span className="theme-toggle__icon" aria-hidden="true"></span>
              <span className="theme-toggle__label">Theme</span>
            </button>
            <a className="header-call" href="tel:+12897680609">
              <span className="header-call__label">Call us</span>
              <span className="header-call__number">(289) 768-0609</span>
            </a>
            <Link to="/quote" className="btn btn--primary btn--nav site-header__cta">
              Get an offer <span className="icon icon--ne" aria-hidden="true"></span>
            </Link>
            <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-menu" ref={toggleRef} onClick={() => setOpen((value) => !value)}>
              <span>Menu</span><span className="icon icon--menu" aria-hidden="true"></span>
            </button>
          </div>
        </div>
        <div className="mobile-menu" id="mobile-menu" hidden={!open}>
          <nav className="container" aria-label="Mobile">
            <ul>
              <li><Link to="/services">Services <span className="icon icon--ne" aria-hidden="true"></span></Link></li>
              <li><Link to="/how-it-works">How it works <span className="icon icon--ne" aria-hidden="true"></span></Link></li>
              <li><Link to="/service-areas">Service areas <span className="icon icon--ne" aria-hidden="true"></span></Link></li>
              <li><Link to="/contact">Contact <span className="icon icon--ne" aria-hidden="true"></span></Link></li>
              <li className="mobile-menu__actions">
                <a className="btn btn--call" href="tel:+12897680609">Call (289) 768-0609</a>
                <Link to="/quote" className="btn btn--primary">Get an offer</Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      {children}
      <footer className="site-footer on-dark">
        <div className="container site-footer__inner">
          <div className="site-footer__lead">
            <img className="footer-official-logo" src="/favicon.png" alt="Auto Scrap Removal official logo" width={64} height={64} loading="lazy" />
            <p className="eyebrow">YOUR CAR. WHAT'S NEXT?</p>
            <p className="site-footer__statement">We buy scrap cars.<br />Any make. Any model.</p>
            <Link to="/quote" className="btn btn--accent">Start with the details <span className="icon icon--ne" aria-hidden="true"></span></Link>
          </div>
          <div className="site-footer__links">
            <nav className="footer-col" aria-label="Footer services">
              <p className="footer-col__title">Services</p>
              <ul>
                <li><Link to="/scrap-car-removal">Scrap car removal</Link></li>
                <li><Link to="/services" hash="cash-for-cars">Cash for cars</Link></li>
                <li><Link to="/services" hash="junk-car-removal">Junk car removal</Link></li>
                <li><Link to="/services" hash="used-car-buying">Used car buying</Link></li>
              </ul>
            </nav>
            <nav className="footer-col" aria-label="Footer company">
              <p className="footer-col__title">Explore</p>
              <ul>
                <li><Link to="/how-it-works">How it works</Link></li>
                <li><Link to="/service-areas">Service areas</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/quote">Get an offer</Link></li>
              </ul>
            </nav>
            <div className="footer-col footer-contact">
              <p className="footer-col__title">Talk to us</p>
              <a className="footer-contact__phone" href="tel:+12897680609">+1 (289) 768-0609</a>
              <a href="https://wa.me/12897680609" target="_blank" rel="noopener noreferrer">WhatsApp <span className="icon icon--ne" aria-hidden="true"></span></a>
              <p>Toronto, the GTA<br />and surrounding areas.</p>
            </div>
          </div>
          <div className="site-footer__base">
            <div className="footer-brand__name">Auto Scrap Removal</div>
            <p><Link to="/privacy">Privacy policy</Link> <span aria-hidden="true">·</span> <Link to="/terms">Terms</Link></p>
            <p className="site-footer__copy">© 2026 Auto Scrap Removal</p>
            <Link to="/admin" className="footer-admin-login">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="5" y="10" width="14" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>
              Login as Admin
            </Link>
          </div>
        </div>
      </footer>
      <a
        className="whatsapp-float"
        href="https://wa.me/12897680609"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Auto Scrap Removal on WhatsApp"
      >
        <span className="whatsapp-float__label" aria-hidden="true">Let’s talk <span>WhatsApp us</span></span>
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.04 0C5.44 0 .07 5.37.07 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.18-1.62a11.98 11.98 0 0 0 5.85 1.49h.01C18.64 23.87 24 18.5 24 11.9c0-3.19-1.24-6.18-3.48-8.42ZM12.04 21.85h-.01a9.93 9.93 0 0 1-5.06-1.38l-.36-.21-3.67.96.98-3.58-.24-.37a9.9 9.9 0 0 1-1.52-5.3c0-5.48 4.46-9.94 9.95-9.94a9.87 9.87 0 0 1 7.03 2.91 9.87 9.87 0 0 1 2.9 7.03c0 5.48-4.46 9.88-10 9.88Zm5.45-7.44c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.88-.78-1.48-1.74-1.65-2.04-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.71.22 1.35.19 1.86.12.57-.09 1.77-.73 2.02-1.43.25-.7.25-1.3.17-1.43-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </a>
      <div className="bottom-bar">
        <a className="btn btn--call" href="tel:+12897680609">Call now</a>
        <Link to="/quote" className="btn btn--primary">Get an offer <span className="icon icon--ne" aria-hidden="true"></span></Link>
      </div>
    </>
  );
}
