import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { ArrowUpRight, Github } from "lucide-react";
import { useState } from "react";
import { Reveal, SectionHeading } from "./Reveal";

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  repositoryUrl?: string;
  liveUrl?: string;
  featured: boolean;
  subtitle?: string;
  status?: string;
  detailedDescription?: string;
  features?: string[];
  deployment?: string;
  contribution?: string;
  screenshot?: { src: string; alt: string };
}

const projects: Project[] = [
  {
    id: "smart-safar",
    title: "Smart Safar",
    featured: true,
    status: "Final Year Project",
    subtitle: "Real-Time Public Transit Tracking System",
    description:
      "Commuters in Faisalabad can find a route, follow buses on a map and check arrival estimates based on live GPS data.",
    detailedDescription:
      "A timetable can't tell passengers whether a bus is still approaching. Our team built an installable web app that distinguishes live updates from a driver's last known location.",
    features: [
      "Search by route, bus number or stop and see matching map markers.",
      "Stream GPS readings from drivers to passengers over Socket.IO.",
      "Manage drivers and routes through the admin dashboard.",
    ],
    contribution:
      "I'm the cloud engineer on our NUML project team. My focus is deploying the frontend and API on AWS.",
    deployment: "AWS Amplify hosts the frontend. The Node.js backend runs on Elastic Beanstalk.",
    technologies: ["Next.js", "Node.js", "Socket.IO", "MongoDB Atlas", "AWS", "PWA"],
    repositoryUrl: "https://github.com/Mr-M-Faisal/Smart-Public-Transit-Tracking-System",
    liveUrl: "https://main.d1h2a231vh6m10.amplifyapp.com/",
    screenshot: {
      src: "/images/projects/smart-safar.webp",
      alt: "Smart Safar home page with links to live buses and routes in Faisalabad",
    },
  },
  {
    id: "cloudpulse",
    title: "CloudPulse",
    featured: true,
    status: "Live Demo",
    subtitle: "Real-Time Cloud Infrastructure Monitoring",
    description:
      "I built CloudPulse to compare Linux server metrics with website uptime and API response times when investigating slow requests.",
    detailedDescription:
      "An endpoint can be reachable while its server is under load. CloudPulse puts HTTP checks and host readings on the same dashboard so I can investigate both.",
    features: [
      "Collect CPU, memory, disk and network readings with a Linux agent.",
      "Stream fresh metrics to the dashboard and refresh history after a reconnect.",
      "Track incidents when readings repeatedly cross a threshold.",
    ],
    deployment:
      "Vercel frontend and Render API. The demo requires sign-in for dashboards. These features describe the repository and may vary by deployed version.",
    technologies: ["Next.js", "Node.js", "MongoDB", "Socket.IO", "Linux", "Docker"],
    repositoryUrl: "https://github.com/Mr-M-Faisal/CloudPulse",
    liveUrl: "https://cloud-pulse-beta.vercel.app/",
    screenshot: {
      src: "/images/projects/cloudpulse.webp",
      alt: "CloudPulse monitoring home page with a service status panel",
    },
  },
  {
    id: "rescuegrid",
    title: "RescueGrid",
    featured: true,
    status: "Academic Simulation",
    subtitle: "Emergency Response & Ambulance Dispatch Simulation",
    description:
      "Teams practice dispatching ambulances in a simulated Faisalabad, from the first incident report to hospital handover.",
    detailedDescription:
      "Assigning the nearest ambulance can leave another area without coverage. This academic simulation lets teams replay fictional calls and compare dispatch choices. It cannot request emergency assistance.",
    features: [
      "Report a fictional incident and compare available crews in role-specific dashboards.",
      "Track assignments and hospital handovers on a shared timeline.",
      "Replay an exercise and review fleet coverage in the simulation lab.",
    ],
    deployment: "Local Docker Compose setup with PostGIS and Redis. No public demo is linked.",
    technologies: ["Next.js", "Express", "Socket.IO", "PostGIS", "Redis", "MapLibre"],
    repositoryUrl: "https://github.com/Mr-M-Faisal/RescueGrid",
    screenshot: {
      src: "/images/projects/rescuegrid.webp",
      alt: "RescueGrid academic simulation landing page with a map of Faisalabad",
    },
  },
  {
    id: "portfolio",
    title: "Personal Portfolio Website",
    featured: false,
    description:
      "My responsive portfolio, built with React and TypeScript and hosted on AWS Amplify.",
    technologies: ["React", "TypeScript", "TanStack Start"],
    repositoryUrl: "https://github.com/Mr-M-Faisal/My-Portfolio",
    liveUrl: "https://main.d2k5cz6lsvlz9o.amplifyapp.com/",
  },
  {
    id: "store",
    title: "Full-Stack E-Commerce Interface",
    featured: false,
    description:
      "Responsive web app featuring database integration, custom UI design, and backend Web APIs.",
    technologies: ["React.js", "C#", "ADO.NET", "SQL Server", "REST API"],
  },
  {
    id: "speed",
    title: "Internet Speed Test Tool",
    featured: false,
    description: "Desktop & CLI application for measuring ping, network speed, and ISP details.",
    technologies: ["Java", "C++", "Networking Protocols"],
  },
];

const featured = projects.filter((p) => p.featured);
export function ProjectStats() {
  return (
    <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border/70 pt-6 text-center">
      {[
        { k: featured.length, v: "Featured Projects" },
        { k: projects.length, v: "Software Projects" },
      ].map((s) => (
        <div key={s.v}>
          <p className="font-display text-2xl font-bold text-accent">{s.k}</p>
          <p className="mt-1 text-xs text-muted-foreground">{s.v}</p>
        </div>
      ))}
    </div>
  );
}

function ProjectLinks({ p }: { p: Project }) {
  if (!p.liveUrl && !p.repositoryUrl) return null;
  return (
    <div className="flex flex-col gap-2 pt-4 min-[420px]:flex-row">
      {p.liveUrl && (
        <a
          href={p.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-transform duration-300 hover:scale-105"
        >
          Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
      {p.repositoryUrl && (
        <a
          href={p.repositoryUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold transition-colors duration-300 hover:border-accent hover:text-accent"
        >
          <Github className="h-3.5 w-3.5" /> GitHub
        </a>
      )}
    </div>
  );
}

function Preview({ p }: { p: Project }) {
  return p.screenshot ? (
    <img
      {...p.screenshot}
      width={1280}
      height={720}
      loading="lazy"
      className="aspect-video w-full rounded-lg border border-border object-cover"
    />
  ) : null;
}
function Tags({ p }: { p: Project }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {p.technologies.map((t) => (
        <li className="chip font-mono !text-xs" key={t}>
          {t}
        </li>
      ))}
    </ul>
  );
}

function ProjectDetails({ p }: { p: Project }) {
  return (
    <Dialog>
      <DialogTrigger
        className="w-full mt-3 inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold transition-colors duration-300 hover:border-accent hover:text-accent"
        aria-label={`View Details for ${p.title}`}
      >
        View Details
      </DialogTrigger>
      <DialogContent className="w-[calc(100%-2rem)] max-w-xl rounded-2xl gap-0 p-0 [&>button]:top-2 [&>button]:right-2 [&>button]:p-3 motion-reduce:animate-none!">
        <DialogTitle className="text-2xl text-foreground pl-5 sm:pl-7 pr-14 pt-4 pb-2">
          {p.title}
        </DialogTitle>
        <div
          tabIndex={0}
          role="region"
          aria-label={p.title + " project information"}
          className="min-w-0 max-h-[calc(85dvh-4rem)] overflow-y-auto overscroll-contain px-5 sm:px-7 pb-6 pt-2 text-sm leading-relaxed text-muted-foreground space-y-4"
        >
          <p className="font-mono text-xs text-accent">{p.status}</p>
          <Preview p={p} />
          <DialogDescription className="leading-relaxed">{p.detailedDescription}</DialogDescription>
          <ul className="list-disc space-y-1 pl-5">
            {p.features?.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <Tags p={p} />
          {p.contribution && <p>{p.contribution}</p>}
          <p>{p.deployment}</p>
          <ProjectLinks p={p} />
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <Reveal delay={i * 0.08} className="h-full">
      <article className="glass-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-6">
        <span className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="font-mono text-xs text-muted-foreground">
            {String(i + 1).padStart(2, "0")}
          </span>
          {p.status && (
            <span className="rounded-full border border-accent/50 text-accent px-2.5 py-0.5 font-mono text-xs">
              {p.status}
            </span>
          )}
        </div>
        <Preview p={p} />
        <h3 className="mt-3 text-xl font-semibold transition-colors duration-300 group-hover:text-accent">
          {p.title}
        </h3>
        {p.subtitle && <p className="mt-1 text-sm font-medium lg:min-h-10">{p.subtitle}</p>}
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
        <div className="mt-5">
          <Tags p={p} />
        </div>
        <div className="mt-auto">
          <ProjectLinks p={p} />
          {p.featured && <ProjectDetails p={p} />}
        </div>
      </article>
    </Reveal>
  );
}

function GithubActivity() {
  const [failed, setFailed] = useState(false);
  return (
    <Reveal className="mt-12">
      <a
        href="https://github.com/Mr-M-Faisal"
        target="_blank"
        rel="noreferrer"
        className="glass-card block rounded-lg p-6"
      >
        <div className="flex items-center gap-2 text-lg font-semibold">
          <Github className="h-5 w-5 text-accent" /> GitHub Activity{" "}
          <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground" />
        </div>
        {!failed && (
          <div className="mt-5 overflow-x-auto">
            <img
              src="https://ghchart.rshah.org/Mr-M-Faisal"
              alt="Muhammad Faisal's GitHub contribution graph"
              loading="lazy"
              onError={() => setFailed(true)}
              className="max-w-full"
            />
          </div>
        )}
        {failed && <p className="mt-3 text-sm text-muted-foreground">View activity on GitHub</p>}
      </a>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="03 / Projects" title="Featured Projects" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <ProjectCard key={p.id} p={p} i={i} />
          ))}
        </div>
        <h2 className="mt-16 mb-6 text-2xl font-semibold">Other Projects</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects
            .filter((p) => !p.featured)
            .map((p, i) => (
              <ProjectCard key={p.id} p={p} i={i} />
            ))}
        </div>
        <GithubActivity />
      </div>
    </section>
  );
}
