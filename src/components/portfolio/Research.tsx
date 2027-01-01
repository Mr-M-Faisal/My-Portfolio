import { Link } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { SectionHeading } from "./Reveal";

export function Research() {
  return (
    <section id="research" className="px-4 pt-32 pb-16 sm:px-6 sm:pt-36 sm:pb-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading page eyebrow="05 / Research" title="Research papers" />
        <article className="glass-card rounded-3xl p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <span className="flex items-center gap-2 text-accent">
              <BookOpen aria-hidden size={18} /> Final year project
            </span>
            <span className="rounded-full border border-border px-3 py-1.5">In preparation</span>
          </div>
          <h2 className="mt-5 text-2xl font-bold">Smart Safar</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
            My team at NUML Faisalabad is preparing a paper on Smart Safar, our real-time bus
            tracking system for Faisalabad. The system uses GPS updates to help passengers locate
            buses and distinguish live readings from last known positions.
          </p>
          <Link
            to="/projects"
            className="mt-5 inline-block py-2 text-sm font-semibold text-accent hover:underline"
          >
            Explore featured projects →
          </Link>
        </article>
      </div>
    </section>
  );
}
