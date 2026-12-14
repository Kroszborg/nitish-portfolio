"use client";

import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*";

/**
 * Text that decodes from random characters into place: once when the page
 * loads (after `delay` ms) and again on hover. Screen readers get the plain text.
 */
export function Scramble({
  text,
  delay = 0,
  speed = 40,
  className,
}: {
  text: string;
  delay?: number;
  speed?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(text);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const run = useCallback(() => {
    if (reduce) return;
    clearInterval(timer.current);
    let step = 0;
    timer.current = setInterval(() => {
      step += 1;
      const settled = step / 2;
      setShown(
        [...text]
          .map((c, i) =>
            c === " " || i < settled ? c : CHARS[Math.floor(Math.random() * CHARS.length)],
          )
          .join(""),
      );
      if (settled >= text.length) {
        clearInterval(timer.current);
        setShown(text);
      }
    }, speed);
  }, [reduce, speed, text]);

  useEffect(() => {
    const t = setTimeout(run, delay);
    return () => {
      clearTimeout(t);
      clearInterval(timer.current);
    };
  }, [run, delay]);

  return (
    <span className={className} onMouseEnter={run} aria-label={text}>
      <span aria-hidden>{shown}</span>
    </span>
  );
}
