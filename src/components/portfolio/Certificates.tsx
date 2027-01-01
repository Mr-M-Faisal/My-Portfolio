import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./Reveal";

const certificates = [
  {
    file: "cyber-workshop",
    title: "Hack the Lab. Then Lock It.",
    type: "Workshop participation",
    date: "2026-12-19",
    issued: "19 Dec 2026",
    description:
      "I took part in a hands-on cybersecurity workshop organized by Faisalabad Institute of Technology & Research Center in partnership with eMindMetrics.",
  },
  {
    file: "decode-lab",
    title: "Cloud Computing (AWS/Azure)",
    type: "Internship completion",
    date: "2026-10-28",
    issued: "28 Oct 2026",
    description:
      "I completed the DecodeLabs virtual internship in cloud computing from 27 September to 27 October 2026.",
  },
];

export function CertificateCount() {
  return certificates.length;
}

export function Certificates() {
  return (
    <section id="certificates" className="px-4 pt-32 pb-16 sm:px-6 sm:pt-36 sm:pb-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading page eyebrow="04 / Certificates" title="Certificates & training" />
        <div className="grid gap-6 md:grid-cols-2">
          {certificates.map(({ file, title, type, date, issued, description }) => (
            <article key={file} className="glass-card flex flex-col rounded-3xl p-5 sm:p-7">
              <img
                className="aspect-[1.41] w-full rounded-xl bg-white object-contain"
                src={`/certificates/${file}.png`}
                loading="lazy"
                alt=""
              />
              <div className="mt-6 flex flex-wrap justify-between gap-2 font-mono text-xs">
                <span className="text-accent">{type}</span>
                <time className="text-muted-foreground" dateTime={date}>
                  {issued}
                </time>
              </div>
              <h2 className="mt-3 text-xl font-bold">{title}</h2>
              <p className="mt-3 mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
              <a
                href={`/certificates/${file}.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-border px-5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                View certificate (PDF)
                <span className="sr-only"> for {title} in a new tab</span>
                <ArrowUpRight aria-hidden size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
