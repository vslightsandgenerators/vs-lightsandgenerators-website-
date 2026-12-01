import { describe, it, expect } from "vitest";
import { quoteSchema, todayInIndia } from "@/lib/quote-validation";
const valid = {
  full_name: "Test Customer",
  mobile: "+91 98765 43210",
  email: "test@example.com",
  event_type: "Wedding",
  service: "Event Lighting",
  event_date: "2099-12-10",
  location: "Test Venue",
};
describe("Quotation requirements", () => {
  it("supports Indian mobile numbers with +91", () =>
    expect(quoteSchema.parse(valid).mobile).toBe("9876543210"));
  it("rejects an invalid Indian mobile number", () =>
    expect(quoteSchema.safeParse({ ...valid, mobile: "1234567890" }).success).toBe(false));
  it("requires a valid email", () =>
    expect(quoteSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false));
  it("prevents past event dates", () =>
    expect(quoteSchema.safeParse({ ...valid, event_date: "2020-01-01" }).success).toBe(false));
  it("rejects nonexistent dates", () =>
    expect(quoteSchema.safeParse({ ...valid, event_date: "2099-02-30" }).success).toBe(false));
  it("makes budget optional", () => expect(quoteSchema.parse(valid).budget).toBe(""));
  it("rejects honeypot submissions", () =>
    expect(quoteSchema.safeParse({ ...valid, website: "spam" }).success).toBe(false));
  it("calculates date in India at midnight", () =>
    expect(todayInIndia(new Date("2026-12-01T19:00:00Z"))).toBe("2026-12-02"));
});
