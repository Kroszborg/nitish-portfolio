"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import type { PromptExample, PromptPart } from "@/content/site";

const ease = [0.16, 1, 0.3, 1] as const;
const TYPE_MS = 28;
const HOLD_MS = 3200;

const tone: Record<PromptExample["result"], string> = {
  Allowed: "text-ok border-ok/40 bg-ok/10",
  Redacted: "text-warn border-warn/40 bg-warn/10",
  Blocked: "text-stop border-stop/40 bg-stop/10",
};

/** Plain-text length of a prompt, used for the typing effect. */
function length(parts: PromptPart[]) {
  return parts.reduce<number>((n, p) => n + text(p).length, 0);
}

function text(part: PromptPart) {
  if (typeof part === "string") return part;
  return "attack" in part ? part.attack : part.masked;
}

/** Renders the first `shown` characters of a prompt, keeping each part's style. */
function Typed({ parts, shown }: { parts: PromptPart[]; shown: number }) {
  let left = shown;
  return parts.map((part, i) => {
    const full = text(part);
    const visible = full.slice(0, Math.max(0, left));
    left -= full.length;
    if (!visible) return null;
    if (typeof part === "string") return <span key={i}>{visible}</span>;
    if ("attack" in part) {
      return (
        <del
          key={i}
          className="box-decoration-clone rounded-sm bg-stop-tint px-1 text-stop decoration-stop decoration-2"
        >
          {visible}
        </del>
      );
    }
    return (
      <span key={i} className="rounded-sm bg-ink px-1.5 text-paper">
        {visible}
      </span>
    );
  });
}

/**
 * A live preview of the LLM Guardrails API: each example prompt is typed in,
 * screened, and given its result. The examples are from the project's README.
 */
export function GuardrailDemo({
  heading,
  prompts,
  caption,
}: {
  heading: string;
  prompts: PromptExample[];
  caption: string;
}) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [paused, setPaused] = useState(false);
  const item = prompts[active];
  const total = length(item.prompt);
  const done = reduce || shown >= total;

  // Type the prompt one character at a time.
  useEffect(() => {
    if (reduce || shown >= total) return;
    const t = setTimeout(() => setShown((n) => n + 1), TYPE_MS);
    return () => clearTimeout(t);
  }, [reduce, shown, total]);

  // Then hold the result and move to the next example.
  useEffect(() => {
    if (reduce || paused || shown < total) return;
    const t = setTimeout(() => {
      setActive((a) => (a + 1) % prompts.length);
      setShown(0);
    }, HOLD_MS);
    return () => clearTimeout(t);
  }, [reduce, paused, shown, total, prompts.length]);

  function pick(i: number) {
    setActive(i);
    setShown(reduce ? total : 0);
  }

  return (
    <figure
      aria-labelledby="demo-title"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className="relative rounded-2xl border border-rule bg-raised/80 p-5 shadow-[0_24px_80px_-32px_rgb(var(--glow)/0.35)] backdrop-blur sm:p-6"
    >
      <h2 id="demo-title" className="text-sm font-semibold">
        {heading}
      </h2>

      <div className="mt-5 rounded-xl border border-rule bg-paper p-4 font-mono text-[0.95rem] leading-relaxed">
        <p className="text-xs text-soft">prompt</p>
        <p className="mt-1 min-h-[3.4em]" aria-live="off">
          {reduce ? <Typed parts={item.prompt} shown={total} /> : <Typed parts={item.prompt} shown={shown} />}
          {!done && <span className="caret ml-0.5 inline-block h-[1.1em] w-[0.55ch] translate-y-[0.15em] bg-accent" />}
        </p>

        {/* the screening sweep */}
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-rule/60">
          <motion.div
            key={active}
            className="h-full rounded-full bg-accent"
            initial={{ width: reduce ? "100%" : "0%" }}
            animate={{ width: done ? "100%" : `${(shown / total) * 100}%` }}
            transition={{ duration: 0.3, ease: "linear" }}
          />
        </div>
        <p className="mt-2 text-xs text-soft">
          screened by regex rules, a classifier and an LLM judge
        </p>
      </div>

      <div className="mt-4 min-h-[3.5rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          {done && (
            <motion.div
              key={item.result}
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45, ease }}
              className="flex flex-wrap items-center gap-3"
            >
              <span
                className={`rounded-full border px-3 py-1 font-mono text-sm font-semibold ${tone[item.result]}`}
              >
                {item.result}
              </span>
              <span className="text-soft">{item.why}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
        <div role="tablist" aria-label="Example prompts" className="flex gap-1.5">
          {prompts.map((p, i) => (
            <button
              key={p.result}
              role="tab"
              aria-selected={i === active}
              onClick={() => pick(i)}
              className={`rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                i === active ? "bg-ink text-paper" : "text-soft hover:text-ink"
              }`}
            >
              {p.result}
            </button>
          ))}
        </div>
        <figcaption className="text-xs text-soft">
          <a href="#projects" className="underline decoration-rule underline-offset-4 hover:decoration-accent">
            {caption}
          </a>
        </figcaption>
      </div>
    </figure>
  );
}
