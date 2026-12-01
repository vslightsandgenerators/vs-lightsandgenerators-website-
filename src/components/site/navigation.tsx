import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, ArrowUp, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/config/business";
export const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Services", "services"],
  ["Contact", "contact"],
];
export function Brand() {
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
export function Footer({ onPrivacy }: { onPrivacy: () => void }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Brand />
            <p className="footer-description">
              Professional event lighting and dependable power, thoughtfully brought together for
              your celebration.
            </p>
            <p className="footer-tagline">
              Lighting Experiences.
              <br />
              Powering Celebrations.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="footer-links">
              {navigation.slice(1).map(([name, id]) => (
                <a key={id} href={`#${id}`}>
                  {name}
                </a>
              ))}
              <a href="#contact">Request a Quote</a>
            </div>
          </div>
          <div>
            <h3>Our expertise</h3>
            <div className="footer-links">
              <a href="#services">Event & Stage Lighting</a>
              <a href="#services">Wedding & Decorative Lighting</a>
              <a href="#services">Generator Rental</a>
              <a href="#services">Corporate Event Lighting</a>
              <a href="#services">Event Power Solutions</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} VS Lights & Generators. All rights reserved.</span>
          <Button variant="link" className="text-action" onClick={onPrivacy}>
            Privacy Policy
          </Button>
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
      {business.whatsapp && (
        <a
          className="quick-whatsapp"
          href={`https://wa.me/${business.whatsapp.replace(/\D/g, "")}`}
          aria-label="Enquire on WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle />
        </a>
      )}
      <div className="mobile-actions">
        {business.phone && (
          <a href={`tel:${business.phone}`}>
            <Phone /> Call Now
          </a>
        )}
        {business.whatsapp && (
          <a href={`https://wa.me/${business.whatsapp.replace(/\D/g, "")}`}>
            <MessageCircle /> WhatsApp
          </a>
        )}
        <a href="#contact">
          <ArrowUpRight /> Get a Quote
        </a>
      </div>
    </>
  );
}
