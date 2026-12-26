import { motion } from "motion/react";
import { ArrowDown, Download, Sparkles } from "lucide-react";

const stack = [
  "Next.js",
  "React",
  "JavaScript",
  "Node.js",
  "AWS",
  "MongoDB",
  "Docker",
  "CI/CD",
  "Socket.IO",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-x-clip px-4 pt-32 pb-16 sm:px-6 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-[1fr_0.85fr] md:gap-10 lg:gap-14">
        <div className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="chip !text-foreground/80"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Available for internships & freelance
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[clamp(2.6rem,7.5vw+0.8rem,6rem)] leading-[0.95] font-bold"
          >
            Muhammad
            <br />
            <span className="text-gradient">Faisal</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-mono text-sm tracking-wide text-accent sm:text-base"
          >
            Full-Stack Developer | AWS Cloud &amp; DevOps
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-xl text-lg text-muted-foreground"
          >
            I'm a Software Engineering student at NUML Faisalabad. I build real-time web apps and
            deploy them on AWS, from the interfaces people use to the APIs and monitoring behind
            them.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#projects"
              className="group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] transition-transform duration-300 hover:scale-[1.04]"
            >
              View My Work
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href="/cv-muhammad-faisal.pdf"
              download
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-2 sm:mt-14"
          >
            {stack.map((s) => (
              <li key={s} className="chip font-mono">
                {s}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[260px] sm:max-w-[300px] md:max-w-none"
        >
          <div className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--color-primary)_35%,transparent),transparent_70%)] blur-2xl" />
          <motion.div
            aria-hidden
            className="absolute -inset-2 rounded-full bg-[conic-gradient(from_0deg,var(--color-primary),var(--color-accent),transparent,var(--color-primary))] opacity-50 blur-[2px]"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative overflow-hidden rounded-full border border-border/60 bg-card/40 backdrop-blur-sm"
          >
            <img
              src="/portrait.webp"
              srcSet="/portrait-520.webp 520w, /portrait-780.webp 780w, /portrait.webp 1254w"
              sizes="(max-width: 639px) 260px, (max-width: 767px) 300px, (max-width: 1199px) 43vw, 504px"
              decoding="async"
              fetchPriority="low"
              alt="Portrait of Muhammad Faisal, software engineering student and full-stack cloud developer"
              className="aspect-square w-full object-cover"
              width={640}
              height={640}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
