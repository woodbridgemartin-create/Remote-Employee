import { describe, expect, it } from "vitest";
import { company } from "@/lib/company";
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
  arrangement: "Part-time",
  budget: 100,
  budget_currency: "GBP",
  budget_period: "Weekly",
  additional: "",
  consent: true,
};
describe("Recruitment business rules", () => {
  it("leaves placement payment trigger unagreed", () =>
    expect(recruitmentRules.feeTrigger).toBeNull());
  it("limits candidate budget visibility to administrators", () =>
    expect(recruitmentRules.candidateBudgetVisibility).toBe("admin-only"));
  it("does not charge candidate applications", () =>
    expect(recruitmentRules.candidateApplicationFee).toBe(0));
  it("does not charge candidate introductions", () =>
    expect(recruitmentRules.candidateIntroductionFee).toBe(0));
  it("does not charge candidate work-finding", () =>
    expect(recruitmentRules.candidateWorkFindingFee).toBe(0));
  it("requires an hourly weekly or monthly budget period", () => {
    expect(enquirySchema.safeParse({ ...enquiry, budget_period: "Yearly" }).success).toBe(false);
    for (const period of ["Hourly", "Weekly", "Monthly"])
      expect(enquirySchema.safeParse({ ...enquiry, budget_period: period }).success).toBe(true);
  });
  it("accepts part-time full-time or either arrangements", () => {
    for (const arrangement of ["Part-time", "Full-time", "Either"])
      expect(enquirySchema.safeParse({ ...enquiry, arrangement }).success).toBe(true);
    expect(enquirySchema.safeParse({ ...enquiry, arrangement: "" }).success).toBe(false);
  });
  it("retains the stated founder experience range", () => {
    expect(company.founderVAsTrainedMinimum).toBe(50);
    expect(company.founderTeamRange).toEqual({ min: 5, max: 50 });
  });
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
