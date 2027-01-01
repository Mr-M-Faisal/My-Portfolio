import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Cloud,
  CodeXml,
  Download,
  FlaskConical,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Workflow,
} from "lucide-react";
import { ProjectCount } from "./Projects";
import { CertificateCount } from "./Certificates";

const interests = [
  {
    Icon: CodeXml,
    title: "Full-stack development",
    text: "I build React interfaces and Node.js APIs that share live data over WebSockets.",
  },
  {
    Icon: Cloud,
    title: "Cloud computing",
    text: "I deploy web apps on AWS Amplify and run backend services on Elastic Beanstalk.",
  },
  {
    Icon: Workflow,
    title: "DevOps & automation",
    text: "I use Docker Compose to test services together and GitHub Actions to check releases.",
  },
  {
    Icon: FlaskConical,
    title: "Research",
    text: "My team is preparing a paper on real-time bus tracking in Faisalabad.",
  },
];

const highlights = [
  { to: "/projects", value: <ProjectCount />, label: "Projects" },
  { to: "/certificates", value: <CertificateCount />, label: "Certificates" },
  { to: "/about", search: { tab: "experience" }, value: 1, label: "Internship" },
  { to: "/research", value: 1, label: "Paper in preparation" },
] as const;

export function About() {
  return (
    <section id="about" aria-label="Profile">
      <div className="grid gap-6 lg:grid-cols-[19rem_1fr]">
        <div className="glass-card flex flex-col items-center justify-center rounded-3xl p-6 text-center">
          <div className="rounded-full bg-linear-to-br from-amber-200 via-amber-500 to-primary p-[3px] shadow-[0_8px_32px_#a1113033]">
            <img
              src="/portrait-520.webp"
              width={192}
              height={192}
              alt="Muhammad Faisal"
              className="size-40 rounded-full border-4 border-background bg-[#4c0712] object-cover sm:size-48"
            />
          </div>
          <h2 className="mt-5 text-2xl font-bold">Muhammad Faisal</h2>
          <p className="mt-1 text-sm text-accent">Full-Stack Developer · AWS &amp; DevOps</p>
          <div className="mt-5 grid gap-3 border-t border-border pt-5 text-left text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <MapPin size={16} aria-hidden className="text-accent" />
              Faisalabad, Pakistan
            </p>
            <p className="flex items-center gap-2">
              <GraduationCap size={16} aria-hidden className="text-accent" />
              BS Software Engineering · NUML
            </p>
            <p className="flex items-center gap-3">
              <span className="ml-1 size-2 rounded-full bg-emerald-400" />
              Open to internships &amp; freelance
            </p>
          </div>
          <div className="mt-4 flex gap-3">
            <a
              className="grid size-11 place-items-center rounded-full border border-border hover:text-accent"
              href="https://github.com/Mr-M-Faisal"
              aria-label="GitHub"
            >
              <Github size={19} />
            </a>
            <a
              className="grid size-11 place-items-center rounded-full border border-border hover:text-accent"
              href="https://www.linkedin.com/in/muhammad-faisal-715080338/"
              aria-label="LinkedIn"
            >
              <Linkedin size={19} />
            </a>
          </div>
        </div>
        <div className="glass-card flex flex-col justify-center gap-6 rounded-3xl p-6 sm:p-9 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_p]:leading-relaxed [&_p]:text-muted-foreground">
          <div>
            <h2>Who I am</h2>
            <p>
              I'm a software engineering student at NUML Faisalabad, Pakistan. I enjoy full-stack
              development, and I'm especially curious about what keeps an application running
              reliably after it goes live.
            </p>
          </div>
          <div>
            <h2>What I do</h2>
            <p>
              I build web interfaces and APIs, deploy them on AWS, and monitor how they perform. One
              of my favorite parts of the work is tracking down why a request that succeeds still
              feels slow to the person waiting for it.
            </p>
          </div>
          <div>
            <h2>Where I'm heading</h2>
            <p>
              I'm working toward a career in cloud and DevOps engineering. My current focus is Linux
              administration and using Terraform to make deployments easier to repeat.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-semibold">
            <a
              href="/cv-muhammad-faisal.pdf"
              download
              className="nav-download inline-flex min-h-11 items-center gap-2 rounded-full px-5"
            >
              <Download size={16} aria-hidden />
              Download CV
            </a>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 hover:border-accent hover:text-accent"
            >
              Get in touch <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
      <nav
        aria-label="Portfolio highlights"
        className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4"
      >
        {highlights.map(({ label, value, ...destination }) => (
          <Link key={label} {...destination} className="glass-card relative rounded-2xl p-4 sm:p-5">
            <ArrowUpRight
              size={17}
              className="absolute top-4 right-4 text-muted-foreground"
              aria-hidden
            />
            <span className="font-display text-3xl font-bold text-accent">{value}</span>
            <span className="mt-1 block text-sm">{label}</span>
          </Link>
        ))}
      </nav>
      <h2 className="mt-12 mb-5 text-2xl font-bold">Areas of focus</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        {interests.map(({ Icon, title, text }) => (
          <article key={title} className="glass-card flex gap-4 rounded-2xl p-6">
            <Icon size={23} aria-hidden className="shrink-0 text-accent" />
            <div>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
