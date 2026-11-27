import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { PageIntro } from "@/components/public-content";
import { FinalCTA } from "@/components/site-shell";
import { Check } from "lucide-react";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About our recruitment business",
      "Remote Employee connects UK businesses with skilled remote professionals through practical human-reviewed sourcing, screening and transparent fees.",
    ),
  component: About,
});
function About() {
  return (
    <>
      <PageIntro eyebrow="About Remote Employee" title="Practical recruitment. People first.">
        Helping UK businesses access experienced remote professionals, with thoughtful introductions
        and straightforward pricing.
      </PageIntro>
      <section className="section">
        <div className="site-width form-layout">
          <div>
            <span className="eyebrow">A direct relationship</span>
            <h2>
              We make the introduction.
              <br />
              You make it work.
            </h2>
          </div>
          <div className="prose-content">
            <p>
              Remote Employee is a recruitment and candidate introduction business focused initially
              on connecting UK businesses with professionals in the Philippines. We help businesses
              define what they need, source relevant people and review suitability before making
              introductions.
            </p>
            <h2>Recruitment with a human touch</h2>
            <p>
              Candidate quality, relevant experience and a considered match matter more than an
              automated ranking. Our approach is human-reviewed, with the business making the final
              selection.
            </p>
            <h2>A simpler business model</h2>
            <p>
              We do not employ candidates, manage their daily work or pay their salaries. The
              business engages the selected candidate directly and agrees compensation and working
              arrangements with them.
            </p>
            <ul className="check-list">
              {[
                "One-off £299 successful placement fee",
                "No monthly subscriptions or staffing management charges",
                "No candidate registration or introduction fees",
                "Private candidate information and consent-led introductions",
              ].map((t) => (
                <li key={t}>
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
            <h2>Our company</h2>
            <p>
              Remote Employee is a trading name of Leadsopedia Limited, company number 13145058.
              Contact hello@remoteemployee.co.uk. Registered office information is awaiting
              confirmation.
            </p>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
