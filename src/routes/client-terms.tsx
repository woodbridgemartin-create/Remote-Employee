import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { LegalPage } from "@/components/legal-content";
export const Route = createFileRoute("/client-terms")({
  head: () =>
    pageHead(
      "Client Terms of Business",
      "Draft client recruitment terms, direct candidate engagement and one-off £299 placement fee.",
    ),
  component: Policy,
});
function Policy() {
  return <LegalPage kind="client-terms" />;
}
