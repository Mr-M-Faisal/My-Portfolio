import { createFileRoute } from "@tanstack/react-router";
import { Projects } from "@/components/portfolio/Projects";
import { portfolioHead } from "@/lib/portfolio-head";

export const Route = createFileRoute("/projects")({
  head: () =>
    portfolioHead(
      "/projects",
      "Projects | Muhammad Faisal",
      "Full-stack applications, real-time transit tracking, infrastructure monitoring and an emergency dispatch simulation.",
    ),
  component: Projects,
});
