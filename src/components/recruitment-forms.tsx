import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, LockKeyhole, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { enquirySchema } from "@/lib/recruitment";
import { PageIntro, Roles } from "./public-content";
export function ConnectionNotice({ kind = "submissions" }: { kind?: string }) {
  return (
    <div className="setup-notice" role="status">
      <strong className="text-foreground">Not accepting {kind} yet.</strong>
      <br />
      Secure accounts and submissions are awaiting the company’s data connection. Nothing entered
      here will be sent or saved. For enquiries, email{" "}
      <a className="text-primary underline" href="mailto:hello@remoteemployee.co.uk">
        hello@remoteemployee.co.uk
      </a>
      .
    </div>
  );
}
export function Field({
  label,
  name,
  type = "text",
  required = true,
  wide = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  wide?: boolean;
  placeholder?: string;
}) {
  return (
    <label className={`field ${wide ? "field-full" : ""}`}>
      <span>
        {label}
        {!required && <span className="ml-1 font-normal text-muted-foreground">(optional)</span>}
      </span>
      <Input
        name={name}
        type={type}
        required={required}
        maxLength={500}
        placeholder={placeholder}
      />
    </label>
  );
}
function LongField({
  label,
  name,
  required = true,
}: {
  label: string;
  name: string;
  required?: boolean;
}) {
  return (
    <label className="field field-full">
      <span>
        {label}
        {!required && " (optional)"}
      </span>
      <Textarea name={name} required={required} maxLength={4000} rows={3} />
    </label>
  );
}
export function BusinessPage() {
  const [error, setError] = useState("");
  function validate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const result = enquirySchema.safeParse({
      ...Object.fromEntries(form),
      consent: form.get("consent") === "on",
    });
    setError(
      result.success
        ? "Your requirements look complete. Sending remains unavailable until secure submission storage is connected. Nothing has been submitted."
        : (result.error.issues[0]?.message ?? "Please check your details."),
    );
  }
  return (
    <>
      <PageIntro eyebrow="For UK businesses" title="Find the support your business deserves.">
        Tell us what you need. We’ll source and screen experienced remote professionals, so you can
        spend less time searching and more time choosing the right person.
      </PageIntro>
      <section className="section">
        <div className="site-width form-layout">
          <aside>
            <span className="eyebrow">Let’s find your person</span>
            <h2>
              Good recruitment.
              <br />
              Less legwork.
            </h2>
            <p className="section-copy">
              A human-reviewed shortlist. A direct relationship. A straightforward one-off £299
              successful placement fee.
            </p>
            <ul className="check-list">
              {[
                "No upfront recruitment enquiry fee",
                "Experienced remote professionals in the Philippines",
                "Human-reviewed sourcing and screening",
                "Interview and select your preferred candidate",
                "Engage and pay your candidate directly",
                "No monthly subscriptions or ongoing staffing fees",
              ].map((t) => (
                <li key={t}>
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
            <p className="section-copy">
              The placement fee is payable when a placement is agreed under our{" "}
              <Link to="/client-terms" className="text-primary underline">
                Client Terms of Business
              </Link>
              .
            </p>
            <div className="mt-8 flex items-center gap-3 text-xs text-muted-foreground">
              <LockKeyhole className="size-5 text-primary" /> Your enquiry is private. No account
              needed.
            </div>
          </aside>
          <div>
            <h2>Your recruitment enquiry</h2>
            <ConnectionNotice />
            <form onSubmit={validate}>
              <div className="form-fields">
                <div className="form-section-label pt-0">01 · Your business</div>
                <Field label="Contact name" name="contact_name" />
                <Field label="Business name" name="business_name" />
                <Field label="Business email" name="email" type="email" />
                <Field label="Telephone number" name="telephone" type="tel" />
                <Field label="Business website" name="website" type="url" required={false} />
                <Field label="Business location" name="location" />
                <div className="form-section-label">02 · The role</div>
                <Field label="Role required" name="role" wide />
                <LongField label="Responsibilities" name="responsibilities" />
                <LongField label="Required skills and experience" name="skills" />
                <Field label="Hours per week" name="hours" type="number" />
                <Field label="Preferred hours / time zone" name="working_hours" />
                <Field label="Desired start date" name="start_date" type="date" />
                <Field label="Candidate pay budget (include currency and period)" name="budget" />
                <LongField label="Additional information" name="additional" required={false} />
                <label className="field-full flex items-start gap-3 text-xs leading-6 text-muted-foreground">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    className="mt-1 size-4 shrink-0 accent-primary"
                  />
                  <span>
                    I acknowledge the{" "}
                    <Link to="/privacy-policy" className="text-primary underline">
                      Privacy Policy
                    </Link>{" "}
                    and understand that my details will be used to respond to my recruitment
                    enquiry.
                  </span>
                </label>
                {error && (
                  <p className="field-full text-sm text-primary" role="status">
                    {error}
                  </p>
                )}
                <div className="field-full flex flex-wrap items-center gap-4">
                  <Button type="submit" variant="outline" className="h-11">
                    Check enquiry details <Check />
                  </Button>
                  <Button type="button" disabled className="h-11">
                    Submit recruitment enquiry <ArrowUpRight />
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="site-width">
          <span className="eyebrow">The support you’re looking for</span>
          <h2 className="mb-9">Roles that help you move forward.</h2>
          <Roles />
        </div>
      </section>
    </>
  );
}
export function RegisterPage() {
  return (
    <>
      <PageIntro eyebrow="Candidate registration" title="Let’s get to know you.">
        Create your private professional profile to be considered for suitable remote opportunities.
        Registration and introductions are always free.
      </PageIntro>
      <section className="section">
        <div className="site-width form-layout">
          <aside>
            <h2>A profile that’s yours.</h2>
            <p className="section-copy">
              Your experience, availability and ambitions help us understand which opportunities
              could be a good fit.
            </p>
            <ul className="check-list">
              {[
                "No registration or introduction charges",
                "Private profile and CV",
                "Human-reviewed opportunities",
                "Your consent before appropriate information sharing",
                "Direct engagement and pay from the business",
              ].map((t) => (
                <li key={t}>
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground">
              Already have an account?{" "}
              <Link to="/auth" className="text-primary underline">
                Candidate login
              </Link>
            </p>
          </aside>
          <div>
            <ConnectionNotice kind="registrations" />
            <fieldset disabled>
              <div className="form-fields">
                <div className="form-section-label pt-0">01 · Personal details</div>
                <Field label="Full name" name="full_name" />
                <Field label="Email address" name="email" type="email" />
                <Field label="Password" name="password" type="password" />
                <Field label="Telephone" name="telephone" type="tel" />
                <Field label="Country" name="country" placeholder="Philippines" />
                <Field label="Location / time zone" name="location" />
                <div className="form-section-label">02 · Professional profile</div>
                <Field label="Professional headline" name="headline" wide />
                <LongField label="Professional summary" name="summary" />
                <LongField label="Skills" name="skills" />
                <LongField label="Previous experience" name="experience" />
                <Field label="Types of roles sought" name="roles" />
                <Field label="Availability" name="availability" />
                <Field label="Preferred working hours" name="working_hours" />
                <Field label="Expected compensation (currency and period)" name="compensation" />
                <label className="field">
                  <span>English proficiency</span>
                  <select name="english">
                    <option value="">Select proficiency</option>
                    <option>Conversational</option>
                    <option>Professional working</option>
                    <option>Fluent</option>
                    <option>Native / bilingual</option>
                  </select>
                </label>
                <Field label="CV" name="cv" type="file" />
                <Field label="LinkedIn profile" name="linkedin" type="url" required={false} />
                <Field label="Portfolio / website" name="portfolio" type="url" required={false} />
                <label className="field-full flex gap-3 text-xs leading-6 text-muted-foreground">
                  <input type="checkbox" className="size-4 mt-1" />
                  <span>
                    I have read and agree to the{" "}
                    <Link to="/candidate-terms" className="text-primary underline">
                      Candidate Terms
                    </Link>{" "}
                    and acknowledge the{" "}
                    <Link to="/privacy-policy" className="text-primary underline">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                <Button disabled className="h-11 field-full">
                  Create free candidate account <ArrowUpRight />
                </Button>
              </div>
            </fieldset>
          </div>
        </div>
      </section>
    </>
  );
}
export function AuthPage({ admin = false, reset = false }: { admin?: boolean; reset?: boolean }) {
  return (
    <>
      <PageIntro
        eyebrow={admin ? "Restricted access" : reset ? "Account recovery" : "Candidate portal"}
        title={admin ? "Administrator sign in." : reset ? "Reset your password." : "Welcome back."}
      >
        {admin
          ? "Recruitment administration is restricted to authorised staff. There is no public administrator registration."
          : reset
            ? "Secure account recovery will be available once accounts are connected."
            : "Sign in to manage your professional profile, CV and availability."}
      </PageIntro>
      <section className="section">
        <div className="site-width">
          <div className="auth-panel">
            <ConnectionNotice kind={admin ? "administrator sign-ins" : "account sign-ins"} />
            <fieldset disabled className="grid gap-5">
              <Field label="Email address" name="email" type="email" />
              {!reset && <Field label="Password" name="password" type="password" />}
              <Button disabled className="h-12">
                {reset ? "Send reset email" : admin ? "Sign in as administrator" : "Sign in"}{" "}
                <LockKeyhole />
              </Button>
            </fieldset>
            {!admin && !reset && (
              <div className="mt-5 flex justify-between gap-4 text-xs">
                <Link to="/register" className="text-primary">
                  Create a free account
                </Link>
                <Link to="/reset-password" className="text-primary">
                  Forgot password?
                </Link>
              </div>
            )}
            <div className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
              <Mail className="size-4" /> Need help?{" "}
              <a href="mailto:hello@remoteemployee.co.uk" className="text-primary">
                Email our team
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
