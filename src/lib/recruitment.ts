import { z } from "zod";
export const recruitmentRules = Object.freeze({
  placementFee: 299,
  candidateFee: 0,
  monthlyFee: 0,
  clientAccountRequired: false,
  candidatePaysEmployer: false,
  feeTrigger: null,
  candidateApplicationFee: 0,
  candidateIntroductionFee: 0,
  candidateWorkFindingFee: 0,
  candidateBudgetVisibility: "admin-only",
});
const text = z.string().trim().min(1, "This field is required").max(2000);
export const enquirySchema = z.object({
  contact_name: text.max(120),
  business_name: text.max(200),
  email: z.string().trim().email().max(255),
  telephone: text.max(40),
  website: z.union([z.literal(""), z.string().url().max(500)]),
  location: text.max(200),
  role: text.max(200),
  responsibilities: text,
  skills: text,
  hours: z.coerce.number().min(1).max(168),
  working_hours: text.max(200),
  start_date: text.max(50),
  arrangement: z.enum(["Part-time", "Full-time", "Either"]),
  budget: z.coerce.number().positive(),
  budget_currency: text.max(10),
  budget_period: z.enum(["Hourly", "Weekly", "Monthly"]),
  additional: z.string().trim().max(4000),
  consent: z.literal(true),
});
export type Enquiry = z.infer<typeof enquirySchema>;
export const pipelineStatuses = [
  "New enquiry",
  "Reviewing requirements",
  "Sourcing candidates",
  "Screening candidates",
  "Candidates shortlisted",
  "Introductions made",
  "Interview stage",
  "Placement agreed",
  "Placement completed",
  "Closed / unsuccessful",
] as const;
export const faqs = [
  [
    "What is Remote Employee?",
    "Remote Employee is a Wales-based recruitment and introduction business helping UK businesses find remote professionals, initially in the Philippines. We source, screen and introduce suitable people; the business and candidate deal directly with each other.",
  ],
  [
    "How much does the service cost?",
    "Our service has a one-off £299 successful placement fee. There is no upfront recruitment enquiry fee and no monthly recruitment subscription. Candidates never pay to register or find work.",
  ],
  [
    "When do I pay the £299 fee?",
    "The payment trigger, timing and method must be agreed in the final Client Terms of Business before you proceed. We do not currently publish an unapproved payment deadline or placement trigger.",
  ],
  [
    "Where are candidates based?",
    "Our initial candidate sourcing is from the Philippines. Suitability, experience and availability are reviewed for each role.",
  ],
  [
    "Can I recruit someone part-time?",
    "Yes. You can request part-time support or flexible weekly hours. Availability depends on the experience, suitability and availability of candidates for your requirements.",
  ],
  [
    "Can I recruit someone full-time?",
    "Yes. Tell us your full-time requirements and preferred time-zone overlap. We review suitable candidates; a request is not a guarantee of availability.",
  ],
  [
    "What types of roles can you help with?",
    "Administration and virtual assistance, customer support, sales administration, e-commerce support, bookkeeping administration and operations support. Other professional support roles can be discussed. Availability depends on candidate suitability.",
  ],
  [
    "Do candidates pay anything?",
    "No. Candidates are never charged registration, application, introduction, work-finding or placement fees.",
  ],
  [
    "Are there any monthly fees?",
    "No monthly recruitment subscriptions or ongoing staffing management fees. Your business pays the chosen candidate directly under your agreed working arrangement.",
  ],
  [
    "Who pays the candidate?",
    "The business pays the candidate directly. The two parties agree remuneration, hours and payment arrangements. Remote Employee does not pay wages or operate payroll.",
  ],
  [
    "Who employs or contracts with the candidate?",
    "The business and candidate agree their own direct contract and working arrangement. Employment or contractor status depends on the facts and applicable law; candidates are not automatically self-employed. Remote Employee is not their employer.",
  ],
  [
    "Does Remote Employee handle payroll?",
    "No. We do not run payroll, process timesheets for payroll, pay candidate salaries or manage their daily work.",
  ],
  [
    "Can I interview candidates?",
    "Yes. You speak directly with suitable introduced candidates, assess fit and select your preferred person before agreeing a working arrangement.",
  ],
  [
    "How are candidates screened?",
    "Our human-led review considers relevant experience, skills, communication, availability and suitability. Any additional checks and their scope should be agreed for the particular role. Screening is not a guarantee of future performance.",
  ],
  [
    "How quickly can I find someone?",
    "Timing depends on your requirements and suitable candidate availability. We can discuss your desired start date, but do not guarantee a placement date or outcome.",
  ],
  [
    "Can I meet Remote Employee in South Wales?",
    "Yes. We are based in South Wales and can speak with local businesses directly, including arranging an in-person meeting where appropriate. Email hello@remoteemployee.co.uk to discuss.",
  ],
  [
    "Do you work with businesses outside Wales?",
    "Yes. We initially prioritise South Wales, including Swansea, Neath, Port Talbot, Bridgend, Cardiff, Llanelli, Carmarthen and Newport, and can work with businesses throughout the UK.",
  ],
  [
    "What happens if a candidate is not suitable?",
    "Tell us your feedback so we can understand the issue. There is no published refund or replacement guarantee; any applicable arrangements must be agreed in the final client terms.",
  ],
  [
    "How do candidates register?",
    "The candidate registration page sets out the experience, skills, availability and consent information we need. Secure online registration is awaiting the company-owned data connection. Registration does not guarantee work or an interview.",
  ],
  [
    "Can candidates work with multiple businesses?",
    "The candidate and each business agree their own availability, working hours and any lawful exclusivity requirements directly.",
  ],
  [
    "How do I contact Remote Employee?",
    "Email hello@remoteemployee.co.uk or visit our Contact page for business, candidate and privacy enquiries.",
  ],
] as const;
