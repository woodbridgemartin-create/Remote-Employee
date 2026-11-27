import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { LegalPage } from "@/components/legal-content";
export const Route = createFileRoute("/cookie-policy")({
  head: () =>
    pageHead(
      "Cookie Policy",
      "Essential website storage, optional cookies and remembered cookie preferences.",
    ),
  component: Policy,
});
function Policy() {
  return <LegalPage kind="cookie-policy" />;
}
