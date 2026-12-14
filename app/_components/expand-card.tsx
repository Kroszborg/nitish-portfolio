"use client";

import { CaretDownIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";

/**
 * A job: the header is always shown, the details open and close.
 * The current job starts open.
 */
export function ExpandCard({
  monogram,
  company,
  role,
  dates,
  place,
  open: startOpen,
  children,
}: {
  monogram: string;
  company: string;
  role: string;
  dates: string;
  place: string;
  open: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(startOpen);
  const id = useId();

  return (
    <div className="py-5 first:pt-0">
      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-4">
          <span
            aria-hidden
            className="grid size-12 shrink-0 place-items-center rounded-lg border border-rule-strong bg-gradient-to-br from-white/[0.12] to-white/[0.02] font-display text-lg font-semibold"
          >
            {monogram}
          </span>
          <div>
            <h3 className="flex items-center gap-2 text-lg font-bold">
              {company}
              <button
                type="button"
                aria-expanded={open}
                aria-controls={id}
                aria-label={open ? `Hide details for ${company}` : `Show details for ${company}`}
                onClick={() => setOpen((o) => !o)}
                className="grid size-6 place-items-center rounded-md text-soft transition-colors hover:bg-white/10 hover:text-ink"
              >
                <CaretDownIcon
                  size={14}
                  weight="bold"
                  className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                />
              </button>
            </h3>
            <p className="text-sm text-soft">{role}</p>
          </div>
        </div>
        <div className="pl-16 text-sm text-soft md:pl-0 md:text-right">
          <p>{dates}</p>
          <p>{place}</p>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
