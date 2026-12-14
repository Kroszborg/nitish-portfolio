import { ArrowDownIcon, ArrowRightIcon } from "@phosphor-icons/react/ssr";

/**
 * The PySpark RAG ingestion pipeline as its README describes it:
 * Bronze (raw text) to Silver (chunks) to Gold (embeddings), each stage a
 * Parquet file. A light runs along the rail the way data moves through.
 */
const stages = [
  { tier: "Bronze", file: "raw/*.txt", steps: ["raw documents"] },
  { tier: "Silver", file: "chunks.parquet", steps: ["clean", "SHA-256 dedupe", "overlapping chunks"] },
  { tier: "Gold", file: "embeddings.parquet", steps: ["batch ONNX embeddings", "384 dimensions"] },
];

export function PipelineVisual() {
  return (
    <div aria-hidden className="flex h-full flex-col justify-center gap-5 px-6 py-7">
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        {stages.map((stage, i) => (
          <div key={stage.tier} className="contents">
            {i > 0 && (
              <span className="grid place-items-center text-faint">
                <ArrowRightIcon size={14} className="hidden sm:block" />
                <ArrowDownIcon size={14} className="sm:hidden" />
              </span>
            )}
            <div className="flex-1 rounded-lg border border-rule bg-white/[0.03] p-3">
              <p className="text-sm font-semibold">{stage.tier}</p>
              <p className="mt-0.5 font-mono text-[11px] text-soft">{stage.file}</p>
              <ul className="mt-2.5 flex flex-wrap gap-1">
                {stage.steps.map((step) => (
                  <li
                    key={step}
                    className="rounded border border-dashed border-rule-strong px-1.5 py-0.5 font-mono text-[10px] text-soft"
                  >
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <div className="relative hidden h-px overflow-hidden bg-rule sm:block">
        <span className="flow absolute inset-y-0 left-0 w-1/4 bg-[linear-gradient(90deg,transparent,rgb(var(--glow)/0.9),transparent)]" />
      </div>
    </div>
  );
}
