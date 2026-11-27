import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { LegalPage } from "@/components/legal-content";
export const Route = createFileRoute("/candidate-screening")({
  head: () =>
    pageHead(
      "Candidate Screening",
      "Human-reviewed screening scope, candidate suitability, consent and recruitment records.",
    ),
  component: Policy,
});
function Policy() {
  return <LegalPage kind="candidate-screening" />;
}
