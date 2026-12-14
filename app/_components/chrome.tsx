"use client";

import { motion, useMotionTemplate, useMotionValue } from "motion/react";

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
