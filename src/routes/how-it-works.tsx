import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { PageIntro, Steps, PricingBand } from "@/components/public-content";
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
            <span className="eyebrow">05 · Successful placement</span>
            <h2 className="mt-4 text-2xl">One successful introduction. One £299 fee.</h2>
            <p className="section-copy mt-4">
              Once a placement is agreed, the one-off £299 placement fee becomes payable under the
              agreed client terms. There are no monthly recruitment subscriptions. The business
              engages and pays the candidate directly.
            </p>
          </div>
        </div>
      </section>
      <PricingBand />
      <FinalCTA />
    </>
  );
}
