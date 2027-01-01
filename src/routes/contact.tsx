import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/portfolio/Contact";
import { portfolioHead } from "@/lib/portfolio-head";

export const Route = createFileRoute("/contact")({
  head: () =>
    portfolioHead(
      "/contact",
      "Contact | Muhammad Faisal",
      "Get in touch with Muhammad Faisal for internships, freelance work or collaboration.",
    ),
  component: Contact,
});
