import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { LegalPage } from "@/components/legal-content";
export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "Personal information, candidate consent, data rights, retention and international access.",
    ),
  component: Policy,
});
function Policy() {
  return <LegalPage kind="privacy-policy" />;
}
