import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { LegalPage } from "@/components/legal-content";
export const Route = createFileRoute("/candidate-terms")({
  head: () =>
    pageHead(
      "Candidate Terms",
      "Draft candidate terms, free introductions, private profiles and direct working arrangements.",
    ),
  component: Policy,
});
function Policy() {
  return <LegalPage kind="candidate-terms" />;
}
