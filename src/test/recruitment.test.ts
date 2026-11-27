import { describe, expect, it } from "vitest";
import { enquirySchema, recruitmentRules } from "@/lib/recruitment";
const enquiry = {
  contact_name: "Test Contact",
  business_name: "Example business",
  email: "test@example.com",
  telephone: "+44 7700 900000",
  website: "",
  location: "London, UK",
  role: "Virtual assistant",
  responsibilities: "Manage calendar and inbox",
  skills: "Administration and communication",
  hours: 20,
  working_hours: "09:00–13:00 UK time",
  start_date: "2026-12-01",
  budget: "£6 per hour",
  additional: "",
  consent: true,
};
describe("Recruitment business rules", () => {
  it("charges a one-off £299 placement fee", () => expect(recruitmentRules.placementFee).toBe(299));
  it("never charges candidates", () => expect(recruitmentRules.candidateFee).toBe(0));
  it("has no monthly fees", () => expect(recruitmentRules.monthlyFee).toBe(0));
  it("does not require business accounts", () =>
    expect(recruitmentRules.clientAccountRequired).toBe(false));
  it("requires a privacy acknowledgement", () => {
    expect(enquirySchema.safeParse({ ...enquiry, consent: false }).success).toBe(false);
    expect(enquirySchema.safeParse(enquiry).success).toBe(true);
  });
  it("requires business contact email", () => {
    expect(enquirySchema.safeParse({ ...enquiry, email: "" }).success).toBe(false);
  });
  it("allows an omitted business website value", () =>
    expect(enquirySchema.safeParse(enquiry).success).toBe(true));
});
