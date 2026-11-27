import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { AuthPage } from "@/components/recruitment-forms";
export const Route = createFileRoute("/auth")({
  head: () =>
    pageHead(
      "Candidate login",
      "Sign in to your private Remote Employee candidate account to manage your professional profile, CV and availability.",
    ),
  component: AuthPage,
});
