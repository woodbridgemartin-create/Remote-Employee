import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { CandidatePage } from "@/components/public-content";
export const Route = createFileRoute("/for-virtual-assistants")({
  head: () =>
    pageHead(
      "Remote opportunities for virtual assistants",
      "Connect with UK businesses seeking remote professionals. Free registration, no candidate fees and direct engagement with your chosen business.",
    ),
  component: CandidatePage,
});
