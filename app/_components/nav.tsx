"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";

const links = [
  ["Work", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
] as const;

/** Floating pill nav that tightens into a smaller pill as you scroll. */
export function Nav({ name, resume }: { name: string; resume: string }) {
  const { scrollY, scrollYProgress } = useScroll();
  const smooth = useSpring(scrollY, { stiffness: 90, damping: 24, mass: 0.6 });
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const maxWidth = useTransform(smooth, [0, 280], wide ? [1024, 660] : [560, 400]);
  const height = useTransform(smooth, [0, 280], [64, 52]);
  const top = useTransform(smooth, [0, 280], [24, 14]);
  const radius = useTransform(smooth, [0, 280], [20, 999]);
  const padding = useTransform(smooth, [0, 280], [22, 14]);
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <motion.nav
      aria-label="Main"
      style={{
        maxWidth,
        height,
        top,
        borderRadius: radius,
        paddingLeft: padding,
        paddingRight: padding,
      }}
      className="fixed left-1/2 z-40 w-[calc(100%-2rem)] -translate-x-1/2 overflow-hidden border border-rule bg-paper/70 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)] backdrop-blur-xl"
    >
      <div className="flex h-full items-center justify-between gap-3">
        <div className="flex items-center gap-4 sm:gap-6">
          <a href="#top" className="flex items-center gap-2.5 font-semibold">
            <span className="grid size-7 place-items-center rounded-md bg-ink font-display text-xs font-bold text-paper">
              NK
            </span>
            <span className="hidden sm:inline">{name.split(" ")[0]}</span>
          </a>
          <ul className="flex items-center gap-3 sm:gap-5">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-sm text-soft transition-colors hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a
          href={resume}
          className="rounded-lg border border-rule-strong bg-white/[0.06] px-3 py-1.5 text-sm font-semibold transition-colors hover:bg-white/[0.12]"
        >
          Resume
        </a>
      </div>
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent/70"
        style={{ scaleX: progress }}
      />
    </motion.nav>
  );
}
