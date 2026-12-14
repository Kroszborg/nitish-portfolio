/**
 * A diagram of the GPT-from-scratch model, drawn from its real shape:
 * 6 transformer blocks with 6 attention heads each. A light climbs the stack
 * the way a token's representation passes through the layers.
 */
export function GptVisual() {
  const layers = 6;
  const heads = 6;
  return (
    <div
      aria-hidden
      className="relative flex h-full flex-col justify-center gap-3 overflow-hidden px-6 py-6"
    >
      <p className="font-mono text-[11px] text-faint">next character</p>
      <div className="relative flex flex-col-reverse gap-1.5 [--climb:9.4rem]">
        {Array.from({ length: layers }, (_, l) => (
          <div
            key={l}
            className="flex h-6 items-center gap-1 rounded-md border border-rule bg-white/[0.03] px-2"
          >
            <span className="w-14 font-mono text-[10px] text-faint">block {l + 1}</span>
            <span className="flex flex-1 gap-1">
              {Array.from({ length: heads }, (_, h) => (
                <span
                  key={h}
                  className="h-2.5 flex-1 rounded-sm bg-white/[0.08]"
                  style={{ opacity: 0.5 + ((l * 7 + h * 3) % 6) / 12 }}
                />
              ))}
            </span>
            <span className="ml-1 h-2.5 w-6 rounded-sm bg-white/[0.12]" />
          </div>
        ))}
        {/* the climbing light */}
        <span className="climb pointer-events-none absolute inset-x-0 bottom-0 h-6 rounded-md bg-[linear-gradient(90deg,transparent,rgb(var(--glow)/0.35),transparent)]" />
      </div>
      <p className="font-mono text-[11px] text-faint">256-character context</p>
    </div>
  );
}
