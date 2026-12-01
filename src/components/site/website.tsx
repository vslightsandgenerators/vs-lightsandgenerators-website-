import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { business } from "@/config/business";
import { Navbar, Footer, QuickContact } from "./navigation";
import LightingExperience from "./LightingExperience.jsx";
import { About, Services, Events, Equipment, WhyUs, Process, Cta } from "./sections";
import { Faq } from "./faq";
import { Contact } from "./contact";
export function Website() {
  const [service, setService] = useState("");
  const [version, setVersion] = useState(0);
  const [privacy, setPrivacy] = useState(false);
  const root = useRef<HTMLDivElement>(null);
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
        <Events />
        <WhyUs />
        <Process />
        <Cta />
        <Faq />
        <Contact selectedService={service} selectionVersion={version} />
      </main>
      <Footer onPrivacy={() => setPrivacy(true)} />
      <QuickContact />
      <Dialog open={privacy} onOpenChange={setPrivacy}>
        <DialogContent>
          <DialogTitle>Privacy Policy</DialogTitle>
          <DialogDescription>VS Lights & Generators · Event enquiries</DialogDescription>
          <div className="privacy-content">
            <p>
              When you submit an enquiry, we collect the contact details and event information you
              choose to provide. This information is securely stored and used to review your
              requirements and discuss your event.
            </p>
            <h3>Your information</h3>
            <p>We keep your enquiry and contact details private.</p>
            <h3>Questions or corrections</h3>
            <p>
              To ask about information you submitted, send a new enquiry and mention your earlier
              request. {business.email && `You can also contact ${business.email}.`}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
