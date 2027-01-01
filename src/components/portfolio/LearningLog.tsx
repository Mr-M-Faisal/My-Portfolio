import { BriefcaseBusiness, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const entries = [
  {
    title: "Deploying Smart Safar",
    summary:
      "Our passenger app needs both an initial route list and a stream of GPS updates. I worked on hosting the frontend on Amplify and the Node.js API on Elastic Beanstalk. A working page alone can't tell me whether the socket is connected.",
    tags: ["AWS Amplify", "Elastic Beanstalk", "Socket.IO"],
  },
  {
    title: "Testing live bus locations",
    summary:
      "A pin can stay on the map long after a driver stops sending GPS updates. I check the timestamp as well as the coordinates. Smart Safar treats a reading older than 30 seconds as a last known position.",
    tags: ["GPS", "Regression testing"],
  },
  {
    title: "Reading server metrics",
    summary:
      "When an API responds slowly, I compare the response time with CPU, memory and network readings from the CloudPulse Linux agent. A successful uptime check can still hide a slow response.",
    tags: ["Linux", "HTTP", "CloudPulse"],
  },
  {
    title: "Checking a release",
    summary:
      "The CloudPulse API and dashboard can pass separate tests yet fail to communicate. I use Docker Compose to run the services together. The container workflow in GitHub Actions checks the stack before release.",
    tags: ["Docker Compose", "GitHub Actions"],
  },
];

export function LearningLog() {
  return (
    <section id="cloud">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-5 text-2xl font-semibold">Internship</h2>
        <article className="glass-card mb-10 flex gap-4 rounded-3xl p-5 sm:gap-6 sm:p-8">
          <div className="hidden size-12 shrink-0 place-items-center rounded-2xl bg-accent/10 text-accent sm:grid">
            <BriefcaseBusiness aria-hidden />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bold">DecodeLabs</h3>
              <p className="font-mono text-xs text-accent">
                <time dateTime="2026-09-27">27 Sep 2026</time> –{" "}
                <time dateTime="2026-10-27">27 Oct 2026</time>
              </p>
            </div>
            <p className="mt-2 font-medium">Cloud Computing Intern · Virtual</p>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              I completed a month of project work and collaborative tasks in cloud computing,
              focusing on AWS and Microsoft Azure.
            </p>
            <a
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
              href="/certificates/decode-lab.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View certificate (PDF) <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </article>
        <h2 className="mb-6 text-2xl font-semibold">Cloud &amp; DevOps project experience</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {entries.map((entry, i) => (
            <Reveal key={entry.title} delay={i * 0.08} className="h-full">
              <article className="glass-card group flex h-full flex-col rounded-lg p-6">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold transition-colors duration-300 group-hover:text-accent">
                  {entry.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {entry.summary}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <li key={tag} className="chip font-mono">
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
