import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { LegalPage } from "@/components/legal-content";
export const Route = createFileRoute("/complaints")({
  head: () =>
    pageHead(
      "Complaints Procedure",
      "How to raise a concern about Remote Employee recruitment or personal data handling.",
    ),
  component: Policy,
});
function Policy() {
  return <LegalPage kind="complaints" />;
}
