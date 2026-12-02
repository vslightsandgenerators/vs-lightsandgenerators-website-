import { useLayoutEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { business } from "@/config/business";
import venuePhoto from "@/assets/hero/lighting-venue-hd.webp";

const lightZones = [
  { position: "12%", cue: 0 },
  { position: "37%", cue: 0.2 },
  { position: "63%", cue: 0.4 },
  { position: "88%", cue: 0.6 },
];
const [brandInitials, ...brandWords] = business.name.split(" ");

export default function LightingExperience() {
  const section = useRef(null);
  const panel = useRef(null);
  const intro = useRef(null);
  const finale = useRef(null);
  const trigger = useRef(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const shell = section.current;
      const site = shell.closest(".site-shell");
      const playhead = { value: 0 };
      const ease = gsap.parseEase("power1.inOut");
      const fade = (value, start, end) =>
        ease(gsap.utils.clamp(0, 1, (value - start) / (end - start)));
      const sync = () => {
        const value = playhead.value;
        const closing = fade(value, 0.78, 0.98);
        const nav = fade(value, 0.13, 0.45);
        const sweep = fade(value, 0.53, 0.92);
        const bounds = shell.getBoundingClientRect();
        const visible = bounds.bottom > 0 && bounds.top < window.innerHeight;
        const opening = visible && value < 1;
        shell.toggleAttribute("data-opening", opening);
        shell.toggleAttribute("data-minimal-nav", opening && nav === 0);
        site?.style.setProperty("--show-nav", nav);
        panel.current.style.setProperty("--intro", 1 - fade(value, 0.05, 0.24));
        panel.current.style.setProperty("--venue-reveal", fade(value, 0.04, 0.36));
        panel.current.style.setProperty("--camera-push", fade(value, 0.04, 0.93));
        panel.current.style.setProperty(
          "--light-cue",
          gsap.utils.clamp(0, 1, (value - 0.18) / 0.57),
        );
        panel.current.style.setProperty("--sweep-position", `${sweep * 88 + 6}%`);
        panel.current.style.setProperty("--sweep-strength", Math.sin(sweep * Math.PI) * 0.36);
        panel.current.style.setProperty("--finale", closing);
        panel.current.style.setProperty("--finale-visibility", closing > 0 ? "visible" : "hidden");
        intro.current.inert = value >= 0.24;
        finale.current.inert = value < 0.88;
      };
      const animation = gsap.to(playhead, {
        value: 1,
        ease: "none",
        onUpdate: sync,
        scrollTrigger: {
          trigger: shell,
          start: "top top",
          end: () => `+=${shell.offsetHeight - panel.current.offsetHeight}`,
          scrub: true,
          onToggle: () => sync(),
          onRefresh: () => sync(),
        },
      });
      trigger.current = animation.scrollTrigger;
      sync();
      return () => {
        trigger.current = null;
        shell.removeAttribute("data-opening");
        shell.removeAttribute("data-minimal-nav");
        site?.style.removeProperty("--show-nav");
        panel.current?.removeAttribute("style");
        if (intro.current) intro.current.inert = false;
        if (finale.current) finale.current.inert = false;
      };
    });
    return () => media.revert();
  }, []);

  function powerUp() {
    const controller = trigger.current;
    if (controller) {
      window.scrollTo({ top: controller.end, behavior: "smooth" });
    }
  }

  return (
    <section
      id="home"
      tabIndex={-1}
      className="lighting-experience"
      ref={section}
      data-opening=""
      data-minimal-nav=""
      aria-label="VS Lights & Generators lighting experience"
    >
      <div className="lighting-panel" ref={panel}>
        <div className="lighting-world" aria-hidden="true">
          <div className="lighting-venue" style={{ "--stage-photo": `url("${venuePhoto}")` }}>
            <img
              className="lighting-photo"
              src={venuePhoto}
              alt=""
              width={1683}
              height={935}
              decoding="async"
            />
            {lightZones.map(({ position, cue }) => (
              <div
                className="lighting-photo-zone"
                key={position}
                style={{
                  "--light-position": position,
                  "--light-offset": cue,
                }}
              />
            ))}
            <div className="lighting-photo-sweep" />
          </div>
        </div>
        <div className="lighting-intro" ref={intro}>
          <div className="lighting-intro-copy">
            <p className="lighting-intro-title">
              <span>{brandInitials}</span> {brandWords.join(" ")}
            </p>
            <p className="lighting-intro-description">Event lighting and generator rentals</p>
          </div>
          <button className="lighting-scroll-cue" type="button" onClick={powerUp}>
            Reveal the Stage
            <span className="lighting-scroll-icon">
              <ArrowDown aria-hidden="true" size={16} />
            </span>
          </button>
        </div>
        <div className="lighting-finale" ref={finale}>
          <h1>
            Powering Moments.
            <br />
            <span>Lighting Memories.</span>
          </h1>
          <p className="lighting-tagline">Professional Event Lighting &amp; Power Solutions</p>
          <div className="lighting-actions">
            <Button asChild className="site-button">
              <a href="#contact">
                Get a Quote <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild className="site-button" variant="heroOutline">
              <a href="#services">Explore Our Services</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
