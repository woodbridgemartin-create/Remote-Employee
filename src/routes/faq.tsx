import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { PageIntro, FAQList } from "@/components/public-content";
import { FinalCTA } from "@/components/site-shell";
export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead(
      "Frequently asked questions",
      "Straight answers about Remote Employee recruitment, £299 placement fees, candidate screening, free registration and direct engagement.",
    ),
  component: FAQ,
});
function FAQ() {
  return (
    <>
      <PageIntro eyebrow="Frequently asked questions" title="Good questions. Straight answers.">
        Everything you need to know about finding remote talent, registering as a candidate and
        working directly together.
      </PageIntro>
      <section className="section">
        <div className="site-width max-w-4xl">
          <FAQList />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
