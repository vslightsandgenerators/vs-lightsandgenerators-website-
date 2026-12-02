import { useState, useEffect, type FormEvent } from "react";
import { ArrowUpRight, ShieldCheck, Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business, phoneHref, serviceOptions, whatsAppHref } from "@/config/business";
import { quoteSchema, todayInIndia } from "@/lib/quote-validation";
export function Contact({
  selectedService,
  selectionVersion,
}: {
  selectedService: string;
  selectionVersion: number;
}) {
  const [service, setService] = useState(selectedService);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [messageUrl, setMessageUrl] = useState("");
  const [status, setStatus] = useState("");
  const [formReady, setFormReady] = useState(false);
  useEffect(() => {
    setService(selectedService);
    setMessageUrl("");
    setFormReady(true);
  }, [selectedService, selectionVersion]);
  function getData(form: HTMLFormElement) {
    const fd = new FormData(form);
    return {
      full_name: String(fd.get("full_name") ?? ""),
      mobile: String(fd.get("mobile") ?? ""),
      email: String(fd.get("email") ?? ""),
      event_type: String(fd.get("event_type") ?? ""),
      service,
      event_date: String(fd.get("event_date") ?? ""),
      location: String(fd.get("location") ?? ""),
      budget: String(fd.get("budget") ?? ""),
      requirements: String(fd.get("requirements") ?? ""),
    };
  }
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = quoteSchema.safeParse(getData(e.currentTarget));
    if (!result.success) {
      const issues: Record<string, string> = {};
      result.error.issues.forEach((i) => {
        issues[String(i.path[0])] = i.message;
      });
      setErrors(issues);
      setStatus("Please check the highlighted fields.");
      return;
    }
    setErrors({});
    if (!whatsAppHref) {
      setStatus("WhatsApp enquiries are currently unavailable.");
      return;
    }
    setStatus("");
    const quote = result.data;
    const message = [
      `Hello ${business.name}! I'd like to request a quote for my event.`,
      "",
      `Name: ${quote.full_name}`,
      `Mobile: +91 ${quote.mobile}`,
      `Email: ${quote.email}`,
      `Event type: ${quote.event_type}`,
      `Service: ${quote.service}`,
      `Event date: ${quote.event_date}`,
      `Location: ${quote.location}`,
      ...(quote.budget.trim() ? [`Budget: ${quote.budget.trim()}`] : []),
      ...(quote.requirements.trim() ? [`Requirements: ${quote.requirements.trim()}`] : []),
    ].join("\n");
    const url = new URL(whatsAppHref);
    url.searchParams.set("text", message);
    setMessageUrl(url.href);
    window.location.assign(url.href);
  }
  function error(name: string) {
    return errors[name] ? (
      <span className="field-error" id={`${name}-error`}>
        {errors[name]}
      </span>
    ) : null;
  }
  function input(name: string, label: string, type: string, placeholder: string, required = true) {
    return (
      <div className="form-field">
        <label htmlFor={name}>
          {label}
          {required ? " *" : ""}
        </label>
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          maxLength={name === "email" ? 254 : 250}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          {...(name === "event_date" ? { min: todayInIndia() } : {})}
        />
        {error(name)}
      </div>
    );
  }
  return (
    <section className="section contact-section" id="contact" tabIndex={-1}>
      <div className="container contact-layout">
        <div className="contact-copy">
          <div className="eyebrow">Let's create something brilliant</div>
          <h2 className="section-heading">
            Ready to Light Up
            <br />
            Your <em>Event?</em>
          </h2>
          <p className="section-intro">
            Tell us what you have in mind. We’ll help bring the right light, the right power and the
            right atmosphere to your event.
          </p>
          <h3 className="contact-brand">VS Lights & Generators</h3>
          <div className="contact-details">
            {business.phone && (
              <a className="contact-detail" href={phoneHref}>
                <Phone />
                <div>
                  <small>Let’s talk</small>
                  <span>{business.phone}</span>
                </div>
              </a>
            )}
            {business.email && (
              <a className="contact-detail" href={`mailto:${business.email}`}>
                <Mail />
                <div>
                  <small>Write to us</small>
                  <span>{business.email}</span>
                </div>
              </a>
            )}
            {business.address && (
              <div className="contact-detail">
                <MapPin />
                <div>
                  <small>Find us</small>
                  <span>{business.address}</span>
                </div>
              </div>
            )}
            {business.locations && (
              <div className="contact-detail">
                <MapPin />
                <div>
                  <small>Service locations</small>
                  <span>{business.locations}</span>
                </div>
              </div>
            )}
          </div>
          <div className="contact-promise">
            <ShieldCheck /> Your details are used only to discuss your event enquiry.
          </div>
        </div>
        <div className="quote-form">
          {messageUrl ? (
            <div className="success-panel" role="status">
              <MessageCircle aria-hidden="true" />
              <h3>Your enquiry is ready.</h3>
              <p>Tap Send in WhatsApp to share it with VS Lights &amp; Generators.</p>
              <Button asChild className="site-button">
                <a href={messageUrl}>Open WhatsApp</a>
              </Button>
              <Button variant="outline" className="site-button" onClick={() => setMessageUrl("")}>
                Plan another event <ArrowUpRight />
              </Button>
            </div>
          ) : (
            <form method="post" onSubmit={handleSubmit} noValidate>
              <h3 className="form-heading">Let’s talk about your event.</h3>
              <div className="form-grid">
                {input("full_name", "Full Name", "text", "Your full name")}
                {input("mobile", "Mobile Number", "tel", "+91 Mobile number")}
                {input("email", "Email Address", "email", "you@example.com")}
                <div className="form-field">
                  <label htmlFor="event_type">Event Type *</label>
                  <select
                    id="event_type"
                    name="event_type"
                    defaultValue=""
                    required
                    aria-invalid={!!errors["event_type"]}
                  >
                    <option value="" disabled>
                      Select event type
                    </option>
                    {[
                      "Wedding",
                      "Corporate Event",
                      "Concert / Live Show",
                      "Exhibition",
                      "Festival",
                      "Private Party",
                      "Outdoor Celebration",
                      "Product Launch",
                      "Other",
                    ].map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                  {error("event_type")}
                </div>
                <div className="form-field">
                  <label htmlFor="service">Required Service *</label>
                  <select
                    id="service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    required
                    aria-invalid={!!errors["service"]}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {serviceOptions.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                  {error("service")}
                </div>
                {input("event_date", "Event Date", "date", "")}
                {input("location", "Event Location", "text", "Venue / City")}
                {input("budget", "Estimated Budget (optional)", "text", "Your budget", false)}
                <div className="form-field full">
                  <label htmlFor="requirements">Additional Requirements</label>
                  <textarea
                    id="requirements"
                    name="requirements"
                    placeholder="Tell us a little about your event…"
                    maxLength={3000}
                  />
                  {error("requirements")}
                </div>
              </div>
              {status && (
                <div className="field-error" role="alert">
                  {status}
                </div>
              )}
              <Button type="submit" className="site-button form-submit" disabled={!formReady}>
                Continue to WhatsApp <ArrowUpRight aria-hidden="true" />
              </Button>
              {whatsAppHref && (
                <p className="form-footnote">
                  WhatsApp opens with your details. Tap Send there to share your enquiry.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
