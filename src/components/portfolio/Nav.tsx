import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Menu, X, Download, House, UserRound, Layers, Award, BookOpen, Mail } from "lucide-react";

const links = [
  { href: "/", label: "Home", Icon: House },
  { href: "/about", label: "About", Icon: UserRound },
  { href: "/projects", label: "Projects", Icon: Layers },
  { href: "/certificates", label: "Certificates", Icon: Award },
  { href: "/research", label: "Research", Icon: BookOpen },
  { href: "/contact", label: "Contact", Icon: Mail },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useLocation({ select: (location) => location.pathname });
  const reduceMotion = useReducedMotion();
  const toggle = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (active === "/about") return;
    let compact = window.scrollY > 24;
    setScrolled(compact);
    const onScroll = () => {
      const next = window.scrollY > 24;
      if (next !== compact) {
        compact = next;
        setScrolled(next);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [active]);

  useEffect(() => {
    setOpen(false);
  }, [active]);

  // Escape to close + lock background scroll while the menu is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close when tapping outside the menu
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  return (
    <header
      className={`portfolio-header inset-x-0 top-0 z-50 flex flex-col items-center px-4 ${active === "/about" ? "relative" : "fixed"}`}
      style={{ paddingTop: "max(1rem, env(safe-area-inset-top))" }}
    >
      <div ref={menuRef} className="relative w-full max-w-5xl">
        <nav
          aria-label="Main navigation"
          className={`nav-glass relative flex w-full items-center justify-between rounded-full pr-3 pl-5 sm:pr-4 sm:pl-7 ${(scrolled && active !== "/about") || open ? "nav-compact py-2" : "py-3"}`}
        >
          <Link
            to="/"
            onClick={() => setOpen(false)}
            aria-label="Muhammad Faisal home"
            className="nav-logo flex h-10 items-center rounded-md"
          >
            <img src="/mf-monogram.svg" width={62} height={34} alt="" />
          </Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  to={l.href}
                  aria-current={active === l.href ? "page" : undefined}
                  className="nav-link isolate flex h-10 items-center px-4 text-sm font-medium"
                >
                  {active === l.href && (
                    <motion.span
                      aria-hidden
                      className="nav-pill absolute inset-0 -z-10 rounded-full"
                      layoutId="current-page"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 36 }
                      }
                    />
                  )}
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a
              href="/cv-muhammad-faisal.pdf"
              download
              className="nav-download hidden h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold sm:inline-flex"
            >
              <Download size={16} aria-hidden /> Download CV
            </a>
            <button
              ref={toggle}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-300/25 text-accent transition-colors duration-300 hover:border-accent hover:text-accent lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile / tablet menu */}
        <div
          id="mobile-menu"
          inert={!open}
          className={`absolute inset-x-0 top-full max-h-[calc(100dvh-7rem)] overflow-y-auto mt-2 origin-top rounded-3xl border border-amber-300/20 bg-[#200e12]/95 p-3 shadow-[var(--shadow-card)] backdrop-blur-xl transition-all duration-300 lg:hidden ${
            open
              ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-2 scale-[0.98] opacity-0"
          }`}
        >
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  to={l.href}
                  aria-current={active === l.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`nav-link flex min-h-11 items-center gap-3 px-4 py-2.5 text-sm ${active === l.href ? "nav-pill" : ""}`}
                >
                  <l.Icon
                    aria-hidden
                    size={17}
                    className={active === l.href ? "text-white" : "text-accent"}
                  />
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-1 sm:hidden">
              <a
                href="/cv-muhammad-faisal.pdf"
                download
                onClick={() => setOpen(false)}
                className="nav-download flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold"
              >
                <Download size={16} aria-hidden /> Download CV
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
