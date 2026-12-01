import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { COMPANY, FOOTER_NOTE, NAVIGATION, PHONE_HREF } from "@/components/site/site-data";

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="site-frame">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" className="site-main">{children}</main>
      <SiteFooter />
      <a className="sticky-call" href={PHONE_HREF} aria-label={`Call ${COMPANY.phone}`}>
        <Phone aria-hidden="true" /> <span>Call {COMPANY.phone}</span>
      </a>
    </div>
  );
}

function BrandLockup({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={`brand-lockup${footer ? " brand-lockup--footer" : ""}`} to="/" aria-label={`${COMPANY.name} home`}>
      {footer ? (
        <span className="brand-footer-text">{COMPANY.name}</span>
      ) : (
        <span className="brand-mark"><img src="/images/digital-cable-hub-logo-concept-b.png" alt={COMPANY.name} /></span>
      )}
    </Link>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <div className="site-header-main">
          <BrandLockup />
          <nav aria-label="Main navigation" className={`site-nav${menuOpen ? " is-open" : ""}`} id="site-nav">
            <div className="site-nav-links">
            {NAVIGATION.map((item) => (
              <Link
                key={item.to}
                className="site-nav-link"
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            </div>
            {/* The only call-to-action: sits in the bar on desktop and at the bottom of the drawer on small screens. */}
            <Button asChild className="site-nav-cta" size="sm">
              <a href={PHONE_HREF} onClick={() => setMenuOpen(false)}>
                <Phone /> Call {COMPANY.phone}
              </a>
            </Button>
          </nav>
          <Button
            aria-controls="site-nav"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="site-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            size="icon"
            variant="outline"
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </header>
    </>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandLockup footer />
            <p className="footer-description">
              Friendly guidance for home internet, TV and streaming, from people who like making tech simple.
            </p>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <ul>
              <li><Link to="/internet">Internet help</Link></li>
              <li><Link to="/cable-tv">TV &amp; streaming help</Link></li>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h2>Policies</h2>
            <ul>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/refund-policy">Refund policy</Link></li>
              <li><Link to="/terms">Terms &amp; conditions</Link></li>
              <li><Link to="/privacy-policy">Privacy policy</Link></li>
              <li><Link to="/disclaimer">Disclaimer</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h2>Contact</h2>
            <ul>
              <li><a href={PHONE_HREF}>{COMPANY.phone}</a></li>
              <li><span>{COMPANY.supportHours}</span></li>
              <li><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
              <li><span>{COMPANY.address}</span></li>
            </ul>
          </div>
        </div>
        <p className="footer-note">{FOOTER_NOTE}</p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {COMPANY.name}</span>
          <span>Assistance fees are separate from any provider charges.</span>
        </div>
      </div>
    </footer>
  );
}