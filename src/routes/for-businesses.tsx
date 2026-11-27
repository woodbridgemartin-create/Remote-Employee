import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { BusinessPage } from "@/components/recruitment-forms";
export const Route = createFileRoute("/for-businesses")({
  head: () =>
    pageHead(
      "Hire a virtual assistant",
      "Recruit experienced Filipino virtual assistants for your UK business. Submit your requirements without an account. One-off £299 successful placement fee.",
    ),
  component: BusinessPage,
});
