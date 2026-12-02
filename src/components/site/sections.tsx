import {
  ArrowUpRight,
  Check,
  Lightbulb,
  Zap,
  AudioLines,
  ClipboardCheck,
  Spotlight,
  PlugZap,
  CalendarCheck,
  ScanEye,
  Headset,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { business, images, services, equipment } from "@/config/business";
export function SectionTitle({
  id,
  label,
  children,
  description,
}: {
  id?: string;
  label: string;
  children: ReactNode;
  description?: string;
}) {
  return (
    <div className="section-head">
      <div>
        <div className="eyebrow">{label}</div>
        <h2 id={id} className="section-heading">
          {children}
        </h2>
      </div>
      {description && <p className="section-intro">{description}</p>}
    </div>
  );
}
export function About() {
  return (
    <section className="section" id="about">
      <div className="container about-layout">
        <div className="about-image reveal">
          <img
            src={images.wedding}
            alt="Elegant event venue with carefully arranged warm decorative lighting"
            width={1536}
            height={1024}
            loading="lazy"
          />
          <div className="image-caption">A little light. A completely different feeling.</div>
        </div>
        <div className="about-copy reveal">
          <div className="eyebrow">The people behind the lights</div>
          <h2 className="section-heading">
            More Than Lighting.
            <br />
            More Than <em>Power.</em>
          </h2>
          <p>
            With <strong>{business.yearsOfExperience} years of experience</strong>, VS Lights &
            Generators provides event lighting and dependable power for weddings, live shows and
            corporate events.
          </p>
          <p>
            From intimate celebrations to large-scale experiences, we bring creative lighting,
            thoughtful power planning and attention to detail — so your vision can take centre
            stage.
          </p>
          <div className="feature-list">
            {[
              "Professional Event Solutions",
              "Dependable Power",
              "Creative Lighting",
              "Attention to Detail",
            ].map((v) => (
              <span key={v}>
                <Check />
                {v}
              </span>
            ))}
          </div>
          <a className="text-action" href="#contact">
            Let’s bring your vision to life <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
export function Services({ enquire }: { enquire: (service: string) => void }) {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [pagination, setPagination] = useState({ count: services.length, current: 0 });
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!carouselApi) return;

    const updatePagination = () => {
      setPagination({
        count: carouselApi.scrollSnapList().length,
        current: carouselApi.selectedScrollSnap(),
      });
    };
    updatePagination();
    carouselApi.on("select", updatePagination).on("reInit", updatePagination);
    return () => {
      carouselApi.off("select", updatePagination).off("reInit", updatePagination);
    };
  }, [carouselApi]);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carouselApi || !carousel) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const supportsHover = window.matchMedia("(hover: hover)");
    const mobile = window.matchMedia("(max-width: 760px)");
    let timer: number | undefined;
    let inView = false;
    const scheduleAutoplay = () => {
      window.clearInterval(timer);
      if (!inView) return;

      timer = window.setInterval(
        () => {
          if (reducedMotion.matches || document.hidden || carousel.contains(document.activeElement))
            return;
          if (supportsHover.matches && carousel.matches(":hover")) return;
          carouselApi.scrollNext();
        },
        mobile.matches ? 3000 : 5000,
      );
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = !!entry && entry.isIntersecting && entry.intersectionRatio >= 0.25;
        scheduleAutoplay();
      },
      { threshold: 0.25 },
    );
    observer.observe(carousel);
    mobile.addEventListener("change", scheduleAutoplay);
    return () => {
      observer.disconnect();
      mobile.removeEventListener("change", scheduleAutoplay);
      window.clearInterval(timer);
    };
  }, [carouselApi]);

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionTitle label="What we do">
          Everything Your Event
          <br />
          Needs to <em>Shine.</em>
        </SectionTitle>
        <Carousel
          ref={carouselRef}
          setApi={setCarouselApi}
          aria-label="Services"
          className="services-carousel reveal"
          opts={{
            align: "start",
            loop: true,
            breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
          }}
        >
          <CarouselContent className="services-carousel-track">
            {services.map((s) => {
              const Icon = s.icon === "power" ? Zap : s.icon === "stage" ? AudioLines : Lightbulb;
              return (
                <CarouselItem className="services-carousel-slide" key={s.name} aria-label={s.name}>
                  <article className="service-card">
                    <div className="service-image">
                      <img src={s.image} alt="" loading="lazy" width={1536} height={1024} />
                      <span className="service-icon" aria-hidden="true">
                        <Icon />
                      </span>
                    </div>
                    <div className="service-content">
                      <h3>{s.name}</h3>
                      <p>{s.description}</p>
                      <Button
                        variant="link"
                        className="text-action"
                        onClick={() => enquire(s.name)}
                      >
                        Enquire Now <ArrowUpRight aria-hidden="true" />
                      </Button>
                    </div>
                  </article>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <div className="services-carousel-dots" role="group" aria-label="Choose a service slide">
            {Array.from({ length: pagination.count }, (_, index) => (
              <button
                key={index}
                type="button"
                className="services-carousel-dot"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === pagination.current ? "true" : undefined}
                onClick={() => carouselApi?.scrollTo(index)}
              />
            ))}
          </div>
        </Carousel>
      </div>
    </section>
  );
}
export function Events() {
  const events = [
    ["Weddings & Receptions", "For the moments you’ll always remember.", images.wedding],
    ["Concerts & Live Shows", "Give every performance its spotlight.", images.stage],
    ["Corporate Events", "Create a lasting impression.", images.corporate],
    ["Outdoor Celebrations", "Let the evening come alive.", images.wedding],
    ["Exhibitions & Trade Shows", "Put your ideas in the best light.", images.corporate],
  ];
  return (
    <section className="section" id="events">
      <div className="container">
        <SectionTitle
          label="Made for your moment"
          description="Different occasions. Different visions. The same attention to every detail."
        >
          Every Occasion Deserves
          <br />
          Its Own <em>Spotlight.</em>
        </SectionTitle>
        <div className="events-grid">
          {events.map(([title, description, img]) => (
            <article className="event-tile reveal" key={title}>
              <img src={img} alt={title} loading="lazy" width={1536} height={1024} />
              <div className="event-title">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="occasion-list">
          <span>Festivals & Cultural Events</span>
          <span>Private Parties</span>
          <span>Product Launches</span>
        </div>
      </div>
    </section>
  );
}
export function Equipment({ enquire }: { enquire: (service: string) => void }) {
  return (
    <section
      className="section equipment-section"
      id="equipment"
      aria-labelledby="equipment-heading"
    >
      <div className="container">
        <SectionTitle id="equipment-heading" label="For hire">
          Event Equipment
        </SectionTitle>
        <div className="equipment-features">
          {equipment.map(({ id, title, photos, items, service }) => (
            <section
              className="equipment-group reveal"
              id={id}
              key={id}
              aria-labelledby={`${id}-heading`}
            >
              <div className="equipment-photo">
                {photos.map(({ src, alt }) => (
                  <img key={src} src={src} alt={alt} loading="lazy" decoding="async" />
                ))}
              </div>
              <div className="equipment-group-content">
                <h3 id={`${id}-heading`}>{title}</h3>
                <ul className="equipment-options" role="list">
                  {items.map((item) => {
                    const rating = item.match(/^(\d+) (kVA)$/);
                    return (
                      <li key={item}>
                        {rating ? (
                          <>
                            <strong>{rating[1]}</strong> <span>{rating[2]}</span>
                          </>
                        ) : (
                          item
                        )}
                      </li>
                    );
                  })}
                </ul>
                <Button
                  variant="outline"
                  className="equipment-enquire"
                  aria-label={`Request availability for ${title}`}
                  onClick={() => enquire(service)}
                >
                  Request Availability <ArrowUpRight aria-hidden="true" />
                </Button>
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
const values = [
  {
    icon: ClipboardCheck,
    title: "Professional Approach",
    description: "Thoughtful planning and organized preparation from the first conversation.",
  },
  {
    icon: Spotlight,
    title: "Creative Lighting Solutions",
    description: "Lighting that complements your venue, your theme and your vision.",
  },
  {
    icon: PlugZap,
    title: "Dependable Power Planning",
    description: "Power arrangements considered alongside the needs of your event.",
  },
  {
    icon: CalendarCheck,
    title: "Event-Focused Solutions",
    description: "No two events are alike. Your requirements shape our approach.",
  },
  {
    icon: ScanEye,
    title: "Attention to Detail",
    description: "From the first fixture to the final spotlight, the details matter.",
  },
  {
    icon: Headset,
    title: "Customer-Focused Service",
    description: "We listen, collaborate and keep your event at the heart of the plan.",
  },
];
export function WhyUs() {
  return (
    <section className="section values-section">
      <div className="container">
        <SectionTitle label="The VS difference">
          Because Every
          <br />
          <em>Moment Matters.</em>
        </SectionTitle>
        <div className="values-grid">
          {values.map(({ icon: Icon, title, description }) => (
            <article className="value-item reveal" key={title}>
              <span className="value-icon" aria-hidden="true">
                <Icon />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Process() {
  const steps = [
    [
      "Share Your Requirements",
      "Tell us about your event, venue, date and the experience you have in mind.",
    ],
    [
      "Plan the Experience",
      "Together, we shape a lighting and power solution around your requirements.",
    ],
    [
      "Setup & Preparation",
      "Equipment is arranged and the event setup prepared to the agreed plan.",
    ],
    [
      "Bring Your Event to Life",
      "The lights come on. The stage is set. Your moment takes centre stage.",
    ],
  ];
  return (
    <section className="section" id="process">
      <div className="container">
        <SectionTitle label="Simple from the start">
          From Your Vision
          <br />
          to the Final <em>Spotlight.</em>
        </SectionTitle>
        <div className="process-grid">
          {steps.map(([title, desc], i) => (
            <article className="process-item reveal" key={title}>
              <span className="process-number">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Cta() {
  return (
    <section className="cta-section">
      <img
        src={images.wedding}
        alt="Warmly illuminated outdoor celebration"
        loading="lazy"
        width={1536}
        height={1024}
      />
      <div className="container">
        <div className="eyebrow">Make it a moment to remember</div>
        <h2>
          Big Moments Deserve
          <br />
          Brilliant <span className="text-primary">Lights.</span>
        </h2>
        <p>
          Planning a wedding, corporate event, celebration or live performance? Let’s create an
          experience worth remembering.
        </p>
        <Button asChild className="site-button">
          <a href="#contact">
            Discuss Your Event <ArrowUpRight />
          </a>
        </Button>
      </div>
    </section>
  );
}
