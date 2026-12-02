import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, ArrowUp, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business, footerPhones, phoneHref, whatsAppHref } from "@/config/business";
import whatsAppLogo from "@/assets/whatsapp-glyph-white.svg";
export const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Services", "services"],
  ["Contact", "contact"],
];
export function Brand({ tagline }: { tagline?: string }) {
  return (
    <a href="#home" className="brand" aria-label="VS Lights and Generators home">
      {business.logo && (
        <span className="brand-mark">
          <img src={business.logo} alt="" width={64} height={64} />
        </span>
      )}
      <span className="brand-text">
        {business.logo ? "LIGHTS & GENERATORS" : business.name.toUpperCase()}
        <small>Event Lighting & Power Solutions</small>
        {tagline && <span className="footer-tagline">{tagline}</span>}
      </span>
    </a>
  );
}
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 30);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    navigation.forEach(([, id]) => {
      if (!id) return;
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", scroll);
      observer.disconnect();
    };
  }, []);
  return (
    <header
      className={`site-header ${scrolled || open ? "scrolled" : ""} ${open ? "menu-open" : ""}`}
    >
      <div className="container nav-inner">
        <Brand />
        <nav className="nav-links" aria-label="Main navigation">
          {navigation.map(([name, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link ${active === id ? "active" : ""}`}
              aria-current={active === id ? "location" : undefined}
            >
              {name}
            </a>
          ))}
        </nav>
        <Button asChild className="site-button nav-quote desktop-quote">
          <a href="#contact">
            Get a Quote <ArrowUpRight />
          </a>
        </Button>
        <Button
          variant="ghost"
          className="icon-button menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          {navigation.map(([name, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
          <Button asChild className="site-button">
            <a href="#contact" onClick={() => setOpen(false)}>
              Get a Quote <ArrowUpRight />
            </a>
          </Button>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Brand tagline="Lighting Experiences. Powering Celebrations." />
          </div>
          <address className="footer-contact">
            <dl>
              {business.address && (
                <div>
                  <dt>Address</dt>
                  <dd>{business.address}</dd>
                </div>
              )}
              {footerPhones.length > 0 && (
                <div>
                  <dt>Phone</dt>
                  <dd className="footer-phone-links">
                    {footerPhones.map(({ label, href }) => (
                      <a key={href} href={href}>
                        {label}
                      </a>
                    ))}
                  </dd>
                </div>
              )}
              {business.email && (
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${business.email}`}>{business.email}</a>
                  </dd>
                </div>
              )}
            </dl>
          </address>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} VS Lights & Generators. All rights reserved.</span>
          <a href="#home" className="text-action">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
export function QuickContact() {
  if (!business.phone && !business.whatsapp) return null;
  return (
    <>
      {whatsAppHref && (
        <a
          className="quick-whatsapp"
          href={whatsAppHref}
          aria-label="Enquire on WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={whatsAppLogo} alt="" width={32} height={32} />
        </a>
      )}
      <div className="mobile-actions">
        {business.phone && (
          <a href={phoneHref}>
            <Phone /> Call Now
          </a>
        )}
        <a href="#contact">
          <ArrowUpRight /> Get a Quote
        </a>
      </div>
    </>
  );
}
