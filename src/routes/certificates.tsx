import { createFileRoute } from "@tanstack/react-router";
import { Certificates } from "@/components/portfolio/Certificates";
import { portfolioHead } from "@/lib/portfolio-head";

export const Route = createFileRoute("/certificates")({
  head: () =>
    portfolioHead(
      "/certificates",
      "Certificates | Muhammad Faisal",
      "My DecodeLabs cloud computing internship and hands-on cybersecurity workshop in Faisalabad.",
    ),
  component: Certificates,
});
