import { createFileRoute } from "@tanstack/react-router";
import { Research } from "@/components/portfolio/Research";
import { portfolioHead } from "@/lib/portfolio-head";

export const Route = createFileRoute("/research")({
  head: () =>
    portfolioHead(
      "/research",
      "Research | Muhammad Faisal",
      "Follow our Smart Safar final year research on GPS-based bus tracking in Faisalabad.",
    ),
  component: Research,
});
