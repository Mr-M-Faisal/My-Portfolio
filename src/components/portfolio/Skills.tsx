import { Cloud, Code2, Database, Layers, Wrench, Server, Container } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const groups = [
  {
    icon: Layers,
    title: "Frontend",
    items: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Progressive Web Apps"],
  },
  {
    icon: Server,
    title: "Backend",
    items: ["Node.js", "Express", "REST APIs", "Socket.IO", "Role-based access", "ADO.NET"],
  },
  {
    icon: Database,
    title: "Databases",
    items: ["MongoDB Atlas", "SQL Server", "PostgreSQL", "Redis"],
  },
  {
    icon: Cloud,
    title: "AWS",
    items: ["Amplify", "Elastic Beanstalk", "EC2", "S3", "IAM", "CloudFront"],
  },
  {
    icon: Container,
    title: "DevOps & Infrastructure",
    learning: ["Linux administration", "Infrastructure as code"],
    items: ["Git", "GitHub Actions", "Linux", "Docker", "Docker Compose", "CI/CD"],
  },
  {
    icon: Wrench,
    title: "Testing & Tools",
    items: ["API testing", "Regression testing", "Software quality assurance", "Figma"],
  },
  {
    icon: Code2,
    title: "Programming Languages",
    items: ["JavaScript", "TypeScript", "C++", "C#", "Python", "Java", "SQL"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="04 / Skills" title="Technical skills" />
        <div className="grid gap-5 sm:grid-cols-2">
          {groups.map((g, i) => (
            <Reveal
              key={g.title}
              delay={i * 0.07}
              className={i === groups.length - 1 ? "sm:col-span-2" : ""}
            >
              <div className="glass-card h-full rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <g.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{g.title}</h3>
                </div>
                {g.learning && <p className="mt-5 font-mono text-xs text-accent">Hands-on</p>}
                <ul className={`${g.learning ? "mt-3" : "mt-5"} flex flex-wrap gap-2`}>
                  {g.items.map((it) => (
                    <li key={it} className="chip font-mono">
                      {it}
                    </li>
                  ))}
                </ul>
                {g.learning && (
                  <>
                    <p className="mt-6 font-mono text-xs text-accent">Currently learning</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {g.learning.map((it) => (
                        <li
                          key={it}
                          className="chip border-dashed border-accent/50 text-accent/90 font-mono"
                        >
                          {it}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
