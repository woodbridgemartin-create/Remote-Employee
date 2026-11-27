import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { AuthPage } from "@/components/recruitment-forms";
export const Route = createFileRoute("/reset-password")({
  head: () =>
    pageHead(
      "Account recovery",
      "Recover access to your Remote Employee candidate account securely.",
    ),
  component: Recovery,
});
function Recovery() {
  return <AuthPage reset />;
}
