import { Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Background } from "@/components/portfolio/Background";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Learning } from "@/components/portfolio/Learning";
import { Projects } from "@/components/portfolio/Projects";
import { LearningLog } from "@/components/portfolio/LearningLog";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";

const title = "Muhammad Faisal | Full-Stack Developer & AWS Cloud";
const description =
  "Explore Muhammad Faisal's software engineering portfolio, featuring real-time web applications, AWS deployments, infrastructure monitoring and DevOps projects.";
const url = "https://main.d2k5cz6lsvlz9o.amplifyapp.com/";
const image = url + "og-image.png";
const alt = "Muhammad Faisal, full-stack cloud developer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: alt },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: alt },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Muhammad Faisal",
          url,
          image: url + "faisal.png",
          sameAs: [
            "https://github.com/Mr-M-Faisal",
            "https://www.linkedin.com/in/muhammad-faisal-715080338/",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <Background />
      <Nav />
      <Hero />
      {/* Separate hydration boundaries let the hero become interactive before lower sections. */}
      <Suspense fallback={null}>
        <About />
      </Suspense>
      <Suspense fallback={null}>
        <Projects />
      </Suspense>
      <Suspense fallback={null}>
        <Skills />
        <LearningLog />
      </Suspense>
      <Suspense fallback={null}>
        <Learning />
        <Education />
        <Contact />
      </Suspense>
    </main>
  );
}
