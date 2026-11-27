import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { LegalPage } from "@/components/legal-content";
export const Route = createFileRoute("/terms-and-conditions")({
  head: () =>
    pageHead("Website Terms", "Draft terms for using the Remote Employee recruitment website."),
  component: Policy,
});
function Policy() {
  return <LegalPage kind="terms-and-conditions" />;
}
