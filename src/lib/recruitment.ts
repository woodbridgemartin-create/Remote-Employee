import { z } from "zod";
export const recruitmentRules = Object.freeze({
  placementFee: 299,
  candidateFee: 0,
  monthlyFee: 0,
  clientAccountRequired: false,
  candidatePaysEmployer: false,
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
  budget: text.max(200),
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
    "How does Remote Employee work?",
    "Tell us the role you need to fill. We source and screen suitable professionals, then introduce a relevant shortlist. You interview, choose and engage your preferred candidate directly.",
  ],
  [
    "How much does it cost?",
    "There is no upfront enquiry fee. A one-off £299 successful placement fee becomes payable when a placement is agreed, in accordance with the Client Terms of Business.",
  ],
  [
    "Are there any monthly fees?",
    "No. There are no monthly subscriptions or ongoing staffing management fees. You pay your chosen candidate directly.",
  ],
  [
    "Who pays the virtual assistant?",
    "Your business agrees compensation with the candidate and pays them directly. Remote Employee does not handle candidate salaries.",
  ],
  [
    "Does Remote Employee employ candidates?",
    "No. We are a recruitment and introduction business. We do not employ candidates, supervise their daily work or provide outsourced staffing.",
  ],
  [
    "Where are candidates based?",
    "Our initial candidate market is the Philippines, connecting experienced remote professionals with UK businesses.",
  ],
  [
    "What types of roles can I recruit?",
    "We help with virtual assistance, administration, customer support, marketing, social media, bookkeeping support and other remote business support roles. Tell us your specific requirements.",
  ],
  [
    "How are candidates screened?",
    "Our team reviews relevant experience, skills, availability and role suitability. Screening is human-reviewed; relevant checks and their scope are discussed for each role.",
  ],
  [
    "Can I interview candidates?",
    "Yes. You can interview introduced candidates and decide who is the right fit for your business.",
  ],
  [
    "Can I choose my preferred candidate?",
    "Yes. The final selection and direct engagement decision are yours.",
  ],
  [
    "How do candidates register?",
    "Candidates create a free account, complete their professional profile and provide their CV, availability and compensation expectations.",
  ],
  [
    "Does candidate registration cost anything?",
    "No. Registration and candidate introductions are free. Candidates are never charged placement fees.",
  ],
  [
    "Can candidates work with multiple businesses?",
    "Candidates and businesses agree their own arrangements directly, including availability and any exclusivity requirements.",
  ],
  [
    "How do I contact Remote Employee?",
    "Email hello@remoteemployee.co.uk, or use the Contact page.",
  ],
] as const;
