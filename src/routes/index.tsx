import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/public-content";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Remote talent for UK businesses",
      "Find experienced Filipino virtual assistants with human-reviewed recruitment. One-off £299 placement fee. Engage and pay your candidate directly.",
    ),
  component: HomePage,
});
