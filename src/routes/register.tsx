import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { RegisterPage } from "@/components/recruitment-forms";
export const Route = createFileRoute("/register")({
  head: () =>
    pageHead(
      "Free candidate registration",
      "Create a private professional candidate profile with Remote Employee. Free registration and introductions for Filipino virtual assistants.",
    ),
  component: RegisterPage,
});
