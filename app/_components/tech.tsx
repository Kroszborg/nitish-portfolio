import {
  siApachearrow,
  siApacheparquet,
  siApachespark,
  siDocker,
  siFastapi,
  siGit,
  siGithubactions,
  siGooglecloud,
  siHuggingface,
  siLangchain,
  siLanggraph,
  siModelcontextprotocol,
  siOnnx,
  siPandas,
  siPydantic,
  siPytest,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siScikitlearn,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

/** Logos for skill names that have one. Names must match content/site.ts. */
const icons: Record<string, SimpleIcon | "openai" | "aws"> = {
  Python: siPython,
  PyTorch: siPytorch,
  LangChain: siLangchain,
  LangGraph: siLanggraph,
  "OpenAI API": "openai",
  FastAPI: siFastapi,
  Docker: siDocker,
  "GCP (Cloud Run)": siGooglecloud,
  TypeScript: siTypescript,
  React: siReact,
  Redis: siRedis,
  "Hugging Face": siHuggingface,
  "Hugging Face Transformers": siHuggingface,
  "GitHub Actions": siGithubactions,
  Pydantic: siPydantic,
  pytest: siPytest,
  Git: siGit,
  MCP: siModelcontextprotocol,
  "AWS (Glue, S3, Redshift)": "aws",
  "scikit-learn": siScikitlearn,
  PySpark: siApachespark,
  "Apache Arrow": siApachearrow,
  Parquet: siApacheparquet,
  "FastEmbed (ONNX)": siOnnx,
  Pandas: siPandas,
};

/** Very dark brand colors would vanish on the dark page, so draw them light. */
function visible(hex: string) {
  const n = parseInt(hex, 16);
  const lum = 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
  return lum < 60 ? "#ededed" : `#${hex}`;
}

export function TechIcon({ name, className = "size-4" }: { name: string; className?: string }) {
  const icon = icons[name];
  if (!icon) return null;
  if (icon === "openai" || icon === "aws") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`/skills/${icon}.${icon === "aws" ? "svg" : "png"}`} alt="" className={`${className} object-contain`} />;
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path d={icon.path} fill={visible(icon.hex)} />
    </svg>
  );
}

/** A dashed chip with the tech's logo, as on the reference site. */
export function Tech({ name, size = "sm" }: { name: string; size?: "sm" | "xs" }) {
  return (
    <span
      className={`chip inline-flex items-center gap-1.5 rounded-md border border-dashed border-rule-strong bg-white/[0.06] align-middle font-semibold text-ink ${
        size === "sm" ? "px-2 py-0.5 text-sm" : "px-1.5 py-0.5 text-xs"
      }`}
    >
      <TechIcon name={name} className={size === "sm" ? "size-4" : "size-3.5"} />
      {name}
    </span>
  );
}
