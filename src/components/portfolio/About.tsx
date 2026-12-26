import { ProjectStats } from "./Projects";
import { Reveal, SectionHeading } from "./Reveal";

export function About() {
  return (
    <section id="about" className="px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="02 / About" title="About me" />
        <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
          <Reveal>
            <div className="group relative mx-auto w-fit">
              <div className="animate-spin-slow absolute -inset-1.5 rounded-full bg-[conic-gradient(from_0deg,var(--color-primary),var(--color-accent),transparent_70%)] opacity-80 blur-[2px]" />
              <img
                src="/portrait.webp"
                srcSet="/portrait-520.webp 520w, /portrait-780.webp 780w, /portrait.webp 1254w"
                sizes="(max-width: 639px) 144px, 176px"
                decoding="async"
                alt="Portrait of Muhammad Faisal"
                loading="lazy"
                className="relative h-36 w-36 rounded-full object-cover ring-4 ring-background transition-transform duration-500 group-hover:scale-105 sm:h-44 sm:w-44"
              />
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="glass-card rounded-2xl p-7">
              <p className="text-lg leading-relaxed text-muted-foreground">
                I'm Muhammad Faisal. For our final year project, my team built Smart Safar so
                passengers in Faisalabad can see where their bus is. I worked on cloud deployment
                and learned how much the app depends on timely GPS updates.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                In CloudPulse, I explore what happens after deployment. I like tracing a slow
                request from the browser to the API and checking what the server was doing at the
                time.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Between testing APIs and working on RescueGrid, an ambulance dispatch simulation,
                I'm learning more about Linux administration, automated deployments and
                infrastructure as code.
              </p>
              <ProjectStats />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
