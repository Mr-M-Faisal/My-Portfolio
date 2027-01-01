import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 14,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (
      !node ||
      !window.IntersectionObserver ||
      !node.animate ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    // Prepare the entrance just before the card reaches the viewport.
    // Leave content visible by default, including before hydration.
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        animation = node.animate(
          [
            { opacity: 0, transform: `translateY(${y}px)` },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 350,
            delay: Math.min(delay, 0.12) * 1000,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          },
        );
      },
      { rootMargin: "0px 0px 250px" },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, [delay, y]);
  return (
    <div className={className} ref={ref}>
      {children}
    </div>
  );
}

export function SectionHeading({
  page = false,
  eyebrow,
  title,
  description,
}: {
  page?: boolean;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  const Heading = page ? "h1" : "h2";
  return (
    <div className="mb-10 max-w-2xl">
      <span className="font-mono text-xs tracking-[0.28em] text-accent uppercase">{eyebrow}</span>
      <Heading className="mt-3 text-3xl font-bold sm:text-4xl">{title}</Heading>
      {description ? <p className="mt-4 text-muted-foreground">{description}</p> : null}
      <div className="mt-6 h-px w-28 bg-gradient-to-r from-primary via-accent to-transparent" />
    </div>
  );
}
