import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { business } from "@/config/business";
import { Navbar, Footer, QuickContact } from "./navigation";
import LightingExperience from "./LightingExperience.jsx";
import { About, Services, Equipment, WhyUs, Process, Cta } from "./sections";
import { Faq } from "./faq";
import { Contact } from "./contact";
export function Website() {
  const [service, setService] = useState("");
  const [version, setVersion] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target || !root.current?.contains(target)) return;

    target.scrollIntoView({ behavior: "instant" });
    void navigate({ to: "/", search: true, hash: "", replace: true, resetScroll: false });
  }, [navigate]);

  function handleSectionLink(event: MouseEvent<HTMLDivElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      !(event.target instanceof Element)
    ) {
      return;
    }

    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

    const target = document.getElementById(link.hash.slice(1));
    if (!target || !event.currentTarget.contains(target)) return;

    event.preventDefault();
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  }

  function enquire(name: string) {
    const mapping: Record<string, string> = {
      "Wedding & Decorative Lighting": "Wedding Lighting",
      "Corporate & Exhibition Lighting": "Corporate Event Lighting",
      "Event Power Solutions": "Lighting and Generator Package",
    };
    setService(mapping[name] ?? name);
    setVersion((v) => v + 1);
    document.getElementById("contact")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) =>
          gsap.from(el, {
            y: 25,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          }),
        );
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);
  return (
    <div
      ref={root}
      onClick={handleSectionLink}
      className={
        business.phone || business.whatsapp ? "site-shell has-mobile-actions" : "site-shell"
      }
    >
      <Navbar />
      <main>
        <LightingExperience />
        <About />
        <Equipment enquire={enquire} />
        <Services enquire={enquire} />
        <WhyUs />
        <Process />
        <Cta />
        <Faq />
        <Contact selectedService={service} selectionVersion={version} />
      </main>
      <Footer />
      <QuickContact />
    </div>
  );
}
