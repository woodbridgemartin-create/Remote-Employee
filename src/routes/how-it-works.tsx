import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { PageIntro, Steps, PricingBand, CandidateSteps } from "@/components/public-content";
import { FinalCTA } from "@/components/site-shell";
export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead(
      "How remote recruitment works",
      "Share your requirements, meet screened candidates and engage your chosen remote professional directly. A clear five-step recruitment process.",
    ),
  component: HowItWorks,
});
function HowItWorks() {
  return (
    <>
      <PageIntro eyebrow="A straightforward process" title="A better connection, step by step.">
        We do the searching and screening. You meet suitable people, decide who fits and build a
        direct working relationship.
      </PageIntro>
      <section className="section">
        <div className="site-width">
          <span className="eyebrow">From enquiry to introduction</span>
          <h2>Good recruitment doesn’t need to be complicated.</h2>
          <Steps />
          <div className="mt-12 border-t pt-8">
            <span className="eyebrow">Roles and responsibilities</span>
            <h2 className="mt-4 text-2xl">A direct agreement between business and candidate.</h2>
            <p className="section-copy mt-4">
              Remote Employee introduces candidates. The business and selected candidate agree their
              own contract, employment or contractor status, working arrangements, hours,
              remuneration and payment. Each party retains responsibilities under applicable law. We
              do not employ candidates, operate payroll or manage daily work. The £299 fee trigger
              and payment timing must be agreed in final client terms.
            </p>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="site-width">
          <span className="eyebrow">For candidates</span>
          <h2>Your experience. A suitable opportunity.</h2>
          <CandidateSteps />
          <p className="section-copy mt-7">
            Registration and work-finding are free. Suitable opportunities are not guaranteed; you
            choose whether to proceed and speak directly with interested businesses.
          </p>
        </div>
      </section>
      <PricingBand />
      <FinalCTA />
    </>
  );
}
