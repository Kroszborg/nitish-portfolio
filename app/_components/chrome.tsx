"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useEffect, useRef } from "react";

const links = [
  ["Work", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
] as const;

/** Sticky frosted nav with a reading-progress line along its bottom edge. */
export function Nav({ initials, resume }: { initials: string; resume: string }) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav
        aria-label="Main"
        className="border-b border-rule/70 bg-paper/75 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#top"
            className="grid size-9 place-items-center rounded-lg border border-rule font-mono text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            aria-label="Back to top"
          >
            {initials}
          </a>
          <ul className="flex items-center gap-1 sm:gap-2">
            {links.map(([label, href]) => (
              <li key={href} className={href === "#skills" ? "hidden sm:block" : ""}>
                <a
                  href={href}
                  className="rounded-lg px-2.5 py-2 text-sm text-soft transition-colors hover:text-ink sm:px-3"
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={resume}
                className="ml-1 rounded-lg bg-ink px-3.5 py-2 text-sm font-semibold text-paper transition-transform hover:-translate-y-px active:translate-y-0"
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
        <motion.div
          aria-hidden
          className="h-px origin-left bg-accent"
          style={{ scaleX: progress }}
        />
      </nav>
    </header>
  );
}

/** The hero backdrop: a faint grid plus a soft light that follows the pointer. */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(70, { stiffness: 60, damping: 20 });
  const y = useSpring(20, { stiffness: 60, damping: 20 });
  const light = useMotionTemplate`radial-gradient(560px circle at ${x}% ${y}%, rgb(var(--glow) / 0.16), transparent 70%)`;

  // The backdrop sits behind the hero content, so listen on the hero itself.
  useEffect(() => {
    const hero = ref.current?.parentElement;
    if (!hero || reduce) return;
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse" || !hero) return;
      const box = hero.getBoundingClientRect();
      x.set(((e.clientX - box.left) / box.width) * 100);
      y.set(((e.clientY - box.top) / box.height) * 100);
    }
    hero.addEventListener("pointermove", move);
    return () => hero.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      <div className="hero-grid absolute inset-0" />
      <motion.div className="absolute inset-0" style={{ background: light }} />
    </div>
  );
}

/** A card whose border and background light up under the pointer. */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgb(var(--glow) / 0.12), transparent 65%)`;
  const edge = useMotionTemplate`radial-gradient(300px circle at ${x}px ${y}px, rgb(var(--glow) / 0.7), transparent 70%)`;

  function move(e: React.PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - box.left);
    y.set(e.clientY - box.top);
  }

  return (
    <motion.div
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(-400);
        y.set(-400);
      }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className={`group relative rounded-2xl border border-rule bg-raised p-px ${className}`}
    >
      {/* the lit border */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: edge }}
      />
      <div className="relative h-full rounded-[15px] bg-raised">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[15px]"
          style={{ background: glow }}
        />
        <div className="relative h-full">{children}</div>
      </div>
    </motion.div>
  );
}

/** The experience timeline: its line fills in as you scroll through it. */
export function TimelineLine({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div ref={ref} className="relative">
      <div
        aria-hidden
        className="absolute top-2 bottom-2 left-[7px] w-px bg-rule md:left-[15.5rem]"
      />
      <motion.div
        aria-hidden
        className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-accent md:left-[15.5rem]"
        style={{ scaleY: fill }}
      />
      {children}
    </div>
  );
}
