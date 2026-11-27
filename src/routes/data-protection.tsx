import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { LegalPage } from "@/components/legal-content";
export const Route = createFileRoute("/data-protection")({
  head: () =>
    pageHead(
      "Data Protection Information",
      "Intended data safeguards and launch requirements for private recruitment records.",
    ),
  component: Policy,
});
function Policy() {
  return <LegalPage kind="data-protection" />;
}
