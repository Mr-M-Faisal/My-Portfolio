import { useEffect } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Award, BookOpen, UserRound } from "lucide-react";
import { Hero } from "@/components/portfolio/Hero";
import { FeaturedWork } from "@/components/portfolio/Projects";
import { portfolioHead, siteUrl as url } from "@/lib/portfolio-head";

const title = "Muhammad Faisal | Full-Stack Developer & AWS Cloud";
const description =
  "Explore Muhammad Faisal's software engineering portfolio, featuring real-time web applications, AWS deployments, infrastructure monitoring and DevOps projects.";
export const Route = createFileRoute("/")({
  head: () => ({
    ...portfolioHead("/", title, description),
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
  component: Home,
});

const destinations = [
  { to: "/about", label: "About me", detail: "Skills, experience & education", Icon: UserRound },
  {
    to: "/certificates",
    label: "Certificates",
    detail: "Cloud computing & cybersecurity",
    Icon: Award,
  },
  {
    to: "/research",
    label: "Research",
    detail: "Smart Safar · Paper in preparation",
    Icon: BookOpen,
  },
] as const;

function Home() {
  const navigate = useNavigate();
  useEffect(() => {
    // Preserve bookmarks from the original single-page portfolio.
    const hash = window.location.hash.slice(1);
    const tab = (
      {
        skills: "skills",
        cloud: "experience",
        learning: "roadmap",
        education: "education",
      } as Record<string, "skills" | "experience" | "roadmap" | "education">
    )[hash];
    if (typeof tab === "string") void navigate({ to: "/about", search: { tab }, replace: true });
    else {
      const to = (["/about", "/projects", "/certificates", "/research", "/contact"] as const).find(
        (path) => path === "/" + hash,
      );
      if (to) void navigate({ to, replace: true });
    }
  }, [navigate]);
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-[67rem] px-4 py-14 sm:px-6">
        <section aria-labelledby="featured">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <h2 id="featured" className="text-3xl font-bold">
              Featured projects
            </h2>
            <Link to="/projects" className="py-2 text-sm font-semibold text-accent hover:underline">
              View all projects →
            </Link>
          </div>
          <FeaturedWork />
        </section>
        <nav aria-label="Explore portfolio" className="mt-14 grid gap-4 sm:grid-cols-3">
          {destinations.map(({ to, label, detail, Icon }) => (
            <Link
              key={to}
              to={to}
              className="glass-card group rounded-2xl p-5 transition-colors hover:border-accent"
            >
              <div className="flex items-center justify-between">
                <Icon className="text-accent" aria-hidden />
                <ArrowUpRight
                  aria-hidden
                  className="text-muted-foreground group-hover:text-accent"
                />
              </div>
              <p className="mt-5 font-display text-xl font-semibold">{label}</p>
              <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
            </Link>
          ))}
        </nav>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-10">
          <h2 className="text-2xl font-bold">Let's build something together</h2>
          <Link
            to="/contact"
            className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Get in touch →
          </Link>
        </div>
      </div>
    </>
  );
}
