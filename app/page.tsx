import {
  ArrowUpRightIcon,
  EnvelopeSimpleIcon,
  FilePdfIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react/ssr";
import { site, type Highlight, type Job, type Project } from "@/content/site";
import { SpotlightCard } from "./_components/chrome";
import { ExpandCard } from "./_components/expand-card";
import { GptVisual } from "./_components/gpt-visual";
import { PipelineVisual } from "./_components/pipeline-visual";
import { GuardrailDemo } from "./_components/guardrail-demo";
import { CountUp, Magnetic, MotionRoot, Reveal } from "./_components/motion";
import { Nav } from "./_components/nav";
import { Scramble } from "./_components/scramble";
import { ShaderBackground } from "./_components/shader-bg";
import { Tech } from "./_components/tech";

const sectionTitle = "font-display text-2xl font-semibold tracking-tight";

/** Turns **text** into bold and [Name] into a tech chip. */
function Rich({ text }: { text: string }) {
  // A chip keeps the punctuation after it, so a comma never starts a line.
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\][,.]?)/).map((part, i) => {
    if (part.startsWith("**")) return <mark key={i}>{part.slice(2, -2)}</mark>;
    if (part.startsWith("[")) {
      const end = part.lastIndexOf("]");
      return (
        <span key={i} className="whitespace-nowrap">
          <Tech name={part.slice(1, end)} />
          {part.slice(end + 1)}
        </span>
      );
    }
    return part;
  });
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul aria-label="Built with" className="mt-3 flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item}>
          <Tech name={item} size="xs" />
        </li>
      ))}
    </ul>
  );
}

function Sidebar() {
  const socials = [
    { label: "LinkedIn", href: site.linkedin, Icon: LinkedinLogoIcon },
    { label: "GitHub", href: site.github, Icon: GithubLogoIcon },
    { label: "Email", href: `mailto:${site.email}`, Icon: EnvelopeSimpleIcon },
  ];
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 id="name" className="font-display text-[2.8rem] leading-[1.02] font-semibold tracking-[-0.03em]">
          <Scramble text={site.name} delay={150} />
        </h1>
        <p className="mt-1 text-lg font-medium tracking-tight text-soft">
          <Scramble text={site.headline} delay={600} />
        </p>
      </div>

      <Reveal delay={0.2}>
        <p className="text-[0.95rem] leading-[2] text-soft">
          <Rich text={site.bio} />
        </p>
      </Reveal>

      <Reveal delay={0.3}>
        <div className="flex flex-wrap gap-2.5">
          <Magnetic
            href={site.resume}
            className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-paper"
          >
            <FilePdfIcon size={18} weight="bold" aria-hidden />
            Resume
          </Magnetic>
          <Magnetic
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-rule-strong bg-white/[0.06] px-4 py-2 text-sm font-semibold transition-colors hover:bg-white/[0.12]"
          >
            <EnvelopeSimpleIcon size={18} weight="bold" aria-hidden />
            Email me
          </Magnetic>
        </div>
      </Reveal>

      <Reveal delay={0.4}>
        <ul className="flex items-center gap-4">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                className="block text-soft transition-colors hover:text-ink"
              >
                <Icon size={28} aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

function Highlights({ items }: { items: Highlight[] }) {
  return (
    <section aria-labelledby="results-title">
      <h2 id="results-title" className={sectionTitle}>
        Results
      </h2>
      <ul className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
        {items.map((item, i) => (
          <Reveal as="li" key={item.label} delay={i * 0.06} className="border-l border-rule-strong pl-4">
            <p className="font-display text-4xl font-semibold tracking-tight">
              <CountUp value={item.value} prefix={item.prefix} suffix={item.suffix} />
            </p>
            <p className="mt-1.5 text-[0.95rem] leading-snug text-soft">{item.label}</p>
            <p className="mt-1.5 text-xs text-faint">{item.where}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function JobBody({ job }: { job: Job }) {
  const stack = [...new Set(job.items.flatMap((i) => i.stack ?? []))];
  return (
    <>
      {stack.length > 0 && (
        <>
          <p className="text-sm font-semibold text-soft">Technologies & tools</p>
          <Stack items={stack} />
        </>
      )}
      <ul className={`${stack.length ? "mt-5" : ""} space-y-3 text-[0.95rem] text-soft`}>
        {job.items.map((item) => (
          <li key={item.text} className="relative pl-4">
            <span aria-hidden className="absolute top-[0.7em] left-0 size-1 rounded-full bg-faint" />
            {item.title && <strong className="text-ink">{item.title}. </strong>}
            <Rich text={item.text} />
          </li>
        ))}
      </ul>
    </>
  );
}

function ProjectCard({
  project,
  visual,
  wide = false,
}: {
  project: Project;
  visual: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <SpotlightCard className="h-full">
      <article
        className={`flex h-full flex-col ${wide ? "lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]" : ""}`}
      >
        <div className={`border-b border-rule ${wide ? "lg:border-r lg:border-b-0" : ""}`}>{visual}</div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-bold">{project.name}</h3>
          <p className="mt-1.5 text-[0.95rem] leading-snug text-soft">{project.summary}</p>
          <ul className="mt-4 space-y-2 text-sm text-soft">
            {project.points.map((point) => (
              <li key={point} className="relative pl-4">
                <span aria-hidden className="absolute top-[0.65em] left-0 size-1 rounded-full bg-faint" />
                <Rich text={point} />
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs font-semibold tracking-wide text-faint">STACK</p>
          <Stack items={project.stack} />
          <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group/link inline-flex items-center gap-1 text-sm font-semibold text-ink"
                >
                  {link.label}
                  <ArrowUpRightIcon
                    size={14}
                    weight="bold"
                    aria-hidden
                    className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  />
                </a>
                {link.note && <span className="block text-xs text-faint">{link.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </SpotlightCard>
  );
}

export default function Home() {
  const monogram = (company: string) =>
    company
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2);
  const visuals: Record<string, React.ReactNode> = {
    "LLM Guardrails": <GuardrailDemo {...site.example} />,
    "PySpark RAG ingestion pipeline": <PipelineVisual />,
    "GPT from scratch": (
      <div className="h-full min-h-56">
        <GptVisual />
      </div>
    ),
  };
  // The pipeline gets a full-width row; the other two sit side by side.
  const wide = "PySpark RAG ingestion pipeline";

  return (
    <MotionRoot>
      <ShaderBackground />
      <a
        href="#experience"
        className="sr-only focus:not-sr-only focus:fixed focus:top-24 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Nav name={site.name} resume={site.resume} />

      <div id="top" className="mx-auto max-w-6xl px-5 pt-32 pb-16 sm:px-6 lg:pt-40">
        <div className="flex flex-col gap-14 lg:flex-row lg:gap-12">
          <aside className="w-full lg:w-72 lg:shrink-0">
            <div className="lg:sticky lg:top-32">
              <Sidebar />
            </div>
          </aside>

          <main className="min-w-0 flex-1 space-y-16">
            <Highlights items={site.highlights} />

            <section id="experience" aria-labelledby="experience-title">
              <h2 id="experience-title" className={sectionTitle}>
                Experience
              </h2>
              <Reveal className="mt-6 space-y-3">
                {site.jobs.map((job, i) => (
                  <ExpandCard
                    key={job.company}
                    monogram={monogram(job.company)}
                    company={job.company}
                    role={job.role}
                    dates={job.dates}
                    place={job.place}
                    open={i === 0}
                  >
                    <JobBody job={job} />
                  </ExpandCard>
                ))}
              </Reveal>
            </section>

            <section id="projects" aria-labelledby="projects-title">
              <h2 id="projects-title" className={sectionTitle}>
                Projects
              </h2>
              <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
                {site.projects.map((project, i) => (
                  <Reveal
                    key={project.name}
                    delay={i * 0.08}
                    className={`h-full ${project.name === wide ? "xl:col-span-2" : ""}`}
                  >
                    <ProjectCard project={project} visual={visuals[project.name]} wide={project.name === wide} />
                  </Reveal>
                ))}
              </div>
            </section>

            <section id="skills" aria-labelledby="skills-title">
              <h2 id="skills-title" className={sectionTitle}>
                Skills
              </h2>
              <dl className="mt-6 space-y-5">
                {site.skills.map((group) => (
                  <Reveal key={group.name} className="grid gap-2.5 md:grid-cols-[11rem_minmax(0,1fr)]">
                    <dt className="text-sm font-semibold text-soft">{group.name}</dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {group.skills.map((s) => (
                        <Tech key={s} name={s} size="xs" />
                      ))}
                    </dd>
                  </Reveal>
                ))}
              </dl>
            </section>

            <section id="education" aria-labelledby="education-title">
              <h2 id="education-title" className={sectionTitle}>
                Education
              </h2>
              <ol className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2">
                {site.education.map((item, i) => (
                  <Reveal as="li" key={item.degree} delay={i * 0.06} >
                    <p className="text-xs text-faint">{item.dates}</p>
                    <h3 className="mt-1.5 font-bold leading-snug">{item.degree}</h3>
                    <p className="mt-1 text-sm text-soft">{item.school}</p>
                    {item.detail && <p className="mt-2 text-sm text-soft">{item.detail}</p>}
                  </Reveal>
                ))}
              </ol>
            </section>

            <section id="contact" aria-labelledby="contact-title">
              <Reveal className="border-t border-rule pt-10">
                <h2 id="contact-title" className="font-display text-3xl font-semibold tracking-tight">
                  {site.contact.heading}
                </h2>
                <p className="mt-2 max-w-[44ch] text-soft">{site.contact.text}</p>
                <Magnetic
                  href={`mailto:${site.email}`}
                  className="mt-6 inline-flex max-w-full items-center gap-2.5 rounded-lg bg-ink px-5 py-3 font-semibold break-all text-paper"
                >
                  <EnvelopeSimpleIcon size={20} weight="bold" aria-hidden className="shrink-0" />
                  {site.email}
                </Magnetic>
              </Reveal>
            </section>
          </main>
        </div>
      </div>
    </MotionRoot>
  );
}
