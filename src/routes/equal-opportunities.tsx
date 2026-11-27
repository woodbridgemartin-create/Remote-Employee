import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { LegalPage } from "@/components/legal-content";
export const Route = createFileRoute("/equal-opportunities")({
  head: () =>
    pageHead(
      "Equal Opportunities",
      "Our approach to fair, relevant and respectful candidate recruitment.",
    ),
  component: Policy,
});
function Policy() {
  return <LegalPage kind="equal-opportunities" />;
}
