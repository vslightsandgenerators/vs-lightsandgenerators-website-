import { useState, useEffect, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  LoaderCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { business, serviceOptions } from "@/config/business";
import { quoteSchema, todayInIndia } from "@/lib/quote-validation";
import { submitQuote } from "@/lib/quote.functions";
export function Contact({
  selectedService,
  selectionVersion,
}: {
  selectedService: string;
  selectionVersion: number;
}) {
  const [service, setService] = useState(selectedService);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [status, setStatus] = useState("");
  const [details, setDetails] = useState("");
  const send = useServerFn(submitQuote);
  useEffect(() => {
    setService(selectedService);
    setSuccess(false);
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
      privacy_consent: fd.get("privacy_consent") === "on",
      website: String(fd.get("website") ?? ""),
    };
  }
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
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
    setBusy(true);
    setStatus("");
    try {
      await send({ data: result.data });
      setSuccess(true);
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Your request could not be saved. Please try again.",
      );
    } finally {
      setBusy(false);
    }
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
    <section className="section contact-section" id="contact">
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
              <a className="contact-detail" href={`tel:${business.phone}`}>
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
          {success ? (
            <div className="success-panel" role="status">
              <CheckCircle2 />
              <h3>
                Your vision is
                <br />
                one step closer.
              </h3>
              <p>Your quotation request has been received by VS Lights & Generators.</p>
              <Button variant="outline" className="site-button" onClick={() => setSuccess(false)}>
                Plan another event <ArrowUpRight />
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              onChange={(e) => {
                const form = e.currentTarget;
                const d = getData(form);
                setDetails(
                  `Hello VS Lights & Generators!\nName: ${d.full_name}\nEvent: ${d.event_type}\nService: ${d.service}\nDate: ${d.event_date}\nLocation: ${d.location}\nBudget: ${d.budget}\nRequirements: ${d.requirements}`,
                );
              }}
            >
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
              <div className="honeypot" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <label className="privacy-check">
                <input type="checkbox" name="privacy_consent" /> I agree that my details may be used
                to contact me about this event enquiry. (Optional)
              </label>
              {status && (
                <div className="field-error" role="alert">
                  {status}
                </div>
              )}
              <Button type="submit" className="site-button form-submit" disabled={busy}>
                {busy ? (
                  <>
                    <LoaderCircle className="animate-spin" /> Sending Your Request
                  </>
                ) : (
                  <>
                    Request My Quote <ArrowUpRight />
                  </>
                )}
              </Button>
              {business.whatsapp && (
                <Button asChild variant="outline" className="site-button form-submit mt-3">
                  <a
                    href={`https://wa.me/${business.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(details || "Hello VS Lights & Generators! I would like to discuss my event.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle /> Send Enquiry on WhatsApp
                  </a>
                </Button>
              )}
              <p className="form-footnote">Your next brilliant moment starts here.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
