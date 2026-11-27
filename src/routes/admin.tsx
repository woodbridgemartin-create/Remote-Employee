import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { AuthPage } from "@/components/recruitment-forms";
export const Route = createFileRoute("/admin")({
  head: () =>
    pageHead(
      "Administrator access",
      "Restricted Remote Employee administrator access for authorised recruitment staff.",
    ),
  component: Admin,
});
function Admin() {
  return <AuthPage admin />;
}
