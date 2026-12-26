import { Reveal, SectionHeading } from "./Reveal";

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
    <section id="cloud" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="05 / Experience" title="Cloud &amp; DevOps Experience" />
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
