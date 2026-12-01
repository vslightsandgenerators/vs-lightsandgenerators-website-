import { z } from "zod";
import { serviceOptions } from "@/config/business";
export function todayInIndia(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
export const quoteSchema = z.object({
  full_name: z.string().trim().min(2, "Enter your full name.").max(100),
  mobile: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, "").replace(/^\+91/, ""))
    .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number.")),
  email: z.email("Enter a valid email address.").max(254),
  event_type: z.string().min(1, "Select an event type.").max(80),
  service: z.string().refine((v) => serviceOptions.includes(v), "Select a required service."),
  event_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose an event date.")
    .refine(
      (v) =>
        !Number.isNaN(Date.parse(v)) &&
        new Date(v).toISOString().slice(0, 10) === v &&
        v >= todayInIndia(),
      "Event dates cannot be in the past.",
    ),
  location: z.string().trim().min(2, "Enter your event location.").max(250),
  budget: z.string().max(100).default(""),
  requirements: z.string().max(3000).default(""),
  privacy_consent: z.boolean().default(false),
  website: z.string().max(0, "Unable to submit this request.").default(""),
});
export type QuoteInput = z.input<typeof quoteSchema>;
