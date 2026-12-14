import {
  ArrowUpRightIcon,
  EnvelopeSimpleIcon,
  FilePdfIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react/ssr";
import { site, type Highlight, type Job, type Project } from "@/content/site";
import {
  HeroBackdrop,
  Nav,
  SpotlightCard,
  TimelineLine,
} from "./_components/chrome";
import { GuardrailDemo } from "./_components/guardrail-demo";
import {
  CountUp,
  Magnetic,
  MotionRoot,
  Reveal,
  RiseText,
} from "./_components/motion";

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const heading = "text-4xl font-semibold tracking-tighter sm:text-5xl";

/** Turns **text** into a highlight. */
function Marked({ text }: { text: string }) {
  return text
    .split("**")
    .map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

function Chips({
  items,
  label = "Built with",
}: {
  items: string[];
  label?: string;
}) {
  return (
    <ul aria-label={label} className="mt-3 flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-rule px-2 py-0.5 font-mono text-xs text-soft transition-colors hover:border-accent hover:text-ink"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Hero() {
  const links = [
    { label: "LinkedIn", href: site.linkedin, Icon: LinkedinLogoIcon },
    { label: "GitHub", href: site.github, Icon: GithubLogoIcon },
  ];
  return (
    <section
      id="top"
      aria-labelledby="name"
      className="relative isolate pt-28 pb-4 sm:pt-32 lg:pb-8"
    >
      <HeroBackdrop />
      <div
        className={`${wrap} grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-16`}
      >
        <div>
          <Reveal>
            <p className="font-mono text-sm text-accent">
              {site.jobs[0].role} at {site.jobs[0].company}
            </p>
          </Reveal>
          <h1
            id="name"
            className="mt-4 text-[clamp(3rem,10vw,6.5rem)] leading-[0.95] font-semibold tracking-tighter"
          >
            <RiseText text={site.name} />
          </h1>
          <Reveal delay={0.5}>
            <p className="mt-6 max-w-[34ch] text-xl leading-snug text-soft sm:text-2xl">
              {site.intro}
            </p>
          </Reveal>
          <Reveal delay={0.65}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic
                href={site.resume}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-accent-ink shadow-[0_10px_30px_-10px_rgb(var(--glow)/0.7)]"
              >
                <FilePdfIcon size={20} weight="bold" aria-hidden />
                Resume
              </Magnetic>
              <Magnetic
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-rule bg-raised px-5 py-3 font-semibold transition-colors hover:border-accent"
              >
                <EnvelopeSimpleIcon size={20} weight="bold" aria-hidden />
                Email me
              </Magnetic>
              {links.map(({ label, href, Icon }) => (
                <a
                  key={href}
                  href={href}
                  aria-label={label}
                  className="grid size-12 place-items-center rounded-xl border border-rule text-soft transition-colors hover:border-accent hover:text-ink"
                >
                  <Icon size={22} aria-hidden />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.4}>
          <GuardrailDemo {...site.example} />
        </Reveal>
      </div>
    </section>
  );
}

function Highlights({ items }: { items: Highlight[] }) {
  // Four tiles: one large, two small, one wide.
  const shape = [
    "sm:col-span-2 lg:row-span-2 bg-accent-tint",
    "bg-raised",
    "bg-raised",
    "sm:col-span-2 bg-raised",
  ];
  return (
    <section aria-label="Results" className={wrap}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
        {items.map((item, i) => (
          <Reveal
            as="li"
            key={item.label}
            delay={i * 0.08}
            className={`relative isolate flex flex-col justify-between overflow-hidden rounded-2xl border border-rule p-6 ${shape[i]}`}
          >
            {i === 0 && (
              <div
                aria-hidden
                className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-[radial-gradient(circle,rgb(var(--glow)/0.35),transparent_70%)]"
              />
            )}
            {i === 3 && (
              <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
            )}
            <p
              className={`font-semibold tracking-tighter text-accent ${
                i === 0 ? "text-7xl sm:text-8xl" : "text-5xl"
              }`}
            >
              <CountUp
                value={item.value}
                prefix={item.prefix}
                suffix={item.suffix}
              />
            </p>
            <div className="mt-6">
              <p
                className={
                  i === 0 ? "max-w-[24ch] text-xl leading-snug" : "leading-snug"
                }
              >
                {item.label}
              </p>
              <p className="mt-2 font-mono text-xs text-soft">{item.where}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function JobEntry({ job }: { job: Job }) {
  return (
    <li className="relative grid gap-x-12 gap-y-3 pb-14 pl-8 last:pb-0 md:grid-cols-[14rem_minmax(0,1fr)] md:pl-0">
      {/* the dot on the timeline */}
      <span
        aria-hidden
        className="absolute top-1.5 left-0 size-[15px] rounded-full border-2 border-accent bg-paper md:left-[calc(15.5rem-7px)]"
      />
      <Reveal>
        <p className="font-mono text-sm text-soft">{job.dates}</p>
      </Reveal>
      <div className="md:pl-12">
        <Reveal>
          <h3 className="text-2xl leading-tight font-semibold tracking-tight">
            {job.role}
          </h3>
          <p className="mt-1 text-soft">
            {job.company}, {job.place}
          </p>
        </Reveal>
        <ul className="mt-5 grid gap-2">
          {job.items.map((item, i) => (
            <Reveal
              as="li"
              key={item.text}
              delay={Math.min(i, 3) * 0.05}
              className="-mx-4 rounded-xl border border-transparent p-4 transition-colors hover:border-rule hover:bg-raised"
            >
              {item.title && <h4 className="font-semibold">{item.title}</h4>}
              <p className={item.title ? "mt-1 text-soft" : "text-soft"}>
                <Marked text={item.text} />
              </p>
              {item.stack && <Chips items={item.stack} />}
            </Reveal>
          ))}
        </ul>
      </div>
    </li>
  );
}

function ProjectCard({ project, big }: { project: Project; big: boolean }) {
  return (
    <SpotlightCard className="h-full">
      <article className="flex h-full flex-col p-7 sm:p-8">
        <h3
          className={`font-semibold tracking-tight ${big ? "text-3xl" : "text-2xl"}`}
        >
          {project.name}
        </h3>
        <p className="mt-3 text-lg leading-snug">{project.summary}</p>
        <ul className="mt-5 space-y-3 text-soft">
          {project.points.map((point) => (
            <li key={point}>
              <Marked text={point} />
            </li>
          ))}
        </ul>
        <Chips items={project.stack} />
        <ul className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-7">
          {project.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group/link inline-flex items-center gap-1.5 font-semibold text-accent"
              >
                {link.label}
                <ArrowUpRightIcon
                  size={16}
                  weight="bold"
                  aria-hidden
                  className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
              </a>
              {link.note && (
                <span className="block text-sm text-soft">{link.note}</span>
              )}
            </li>
          ))}
        </ul>
      </article>
    </SpotlightCard>
  );
}

/** The one marquee on the page: a sample of skills sliding past. */
function SkillsMarquee({ skills }: { skills: string[] }) {
  const row = (copy: boolean) => (
    <ul
      aria-hidden={copy || undefined}
      className="flex shrink-0 items-center gap-3 pr-3"
    >
      {skills.map((s) => (
        <li
          key={s}
          className="rounded-full border border-rule bg-raised px-4 py-2 font-mono text-sm whitespace-nowrap text-soft"
        >
          {s}
        </li>
      ))}
    </ul>
  );
  return (
    <div
      aria-hidden
      className="marquee relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export default function Home() {
  const sample = site.skills.flatMap((g) => g.skills.slice(0, 5));
  return (
    <MotionRoot>
      <a
        href="#experience"
        className="sr-only focus:not-sr-only focus:fixed focus:top-20 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Nav initials={site.initials} resume={site.resume} />

      <main className="space-y-28 sm:space-y-36">
        <Hero />

        <Highlights items={site.highlights} />

        <section
          id="experience"
          aria-labelledby="experience-title"
          className={wrap}
        >
          <Reveal>
            <h2 id="experience-title" className={heading}>
              Experience
            </h2>
          </Reveal>
          <TimelineLine>
            <ol className="mt-12">
              {site.jobs.map((job) => (
                <JobEntry key={job.company} job={job} />
              ))}
            </ol>
          </TimelineLine>
        </section>

        <section id="projects" aria-labelledby="projects-title" className={wrap}>
          <Reveal>
            <h2 id="projects-title" className={heading}>
              Projects
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            {site.projects.map((project, i) => (
              <Reveal key={project.name} delay={i * 0.1} className="h-full">
                <ProjectCard project={project} big={i === 0} />
              </Reveal>
            ))}
          </div>
        </section>

        <section id="skills" aria-labelledby="skills-title">
          <div className={wrap}>
            <Reveal>
              <h2 id="skills-title" className={heading}>
                Skills
              </h2>
            </Reveal>
          </div>
          <div className="mt-10">
            <SkillsMarquee skills={sample} />
          </div>
          <dl className={`${wrap} mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2`}>
            {site.skills.map((group, i) => (
              <Reveal key={group.name} delay={(i % 2) * 0.08}>
                <dt className="font-semibold">{group.name}</dt>
                <dd>
                  <Chips items={group.skills} label={group.name} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </section>

        <section
          id="education"
          aria-labelledby="education-title"
          className={wrap}
        >
          <Reveal>
            <h2 id="education-title" className={heading}>
              Education
            </h2>
          </Reveal>
          <ol className="mt-10 grid gap-10 md:grid-cols-2">
            {site.education.map((item, i) => (
              <Reveal
                as="li"
                key={item.degree}
                delay={i * 0.08}
                className="border-t border-rule pt-6"
              >
                <p className="font-mono text-sm text-soft">{item.dates}</p>
                <h3 className="mt-2 text-xl leading-snug font-semibold">
                  {item.degree}
                </h3>
                <p className="mt-1">{item.school}</p>
                {item.detail && (
                  <p className="mt-2 max-w-[60ch] text-soft">{item.detail}</p>
                )}
              </Reveal>
            ))}
          </ol>
        </section>
      </main>

      <footer
        id="contact"
        className="relative isolate mt-28 overflow-hidden border-t border-rule sm:mt-36"
      >
        <div
          aria-hidden
          className="absolute inset-x-0 -bottom-40 -z-10 mx-auto h-80 max-w-3xl rounded-full bg-[radial-gradient(ellipse,rgb(var(--glow)/0.22),transparent_70%)] blur-2xl"
        />
        <div className={`${wrap} py-20 sm:py-28`}>
          <Reveal>
            <h2 className="text-5xl font-semibold tracking-tighter sm:text-7xl">
              {site.contact.heading}
            </h2>
            <p className="mt-4 max-w-[40ch] text-lg text-soft">
              {site.contact.text}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Magnetic
              href={`mailto:${site.email}`}
              className="mt-10 inline-flex max-w-full items-center gap-3 rounded-2xl border border-rule bg-raised px-6 py-4 text-[clamp(1rem,3.6vw,1.75rem)] font-semibold break-all transition-colors hover:border-accent hover:text-accent"
            >
              <EnvelopeSimpleIcon size={28} aria-hidden className="shrink-0" />
              {site.email}
            </Magnetic>
          </Reveal>
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-soft">
            {[
              ["LinkedIn", site.linkedin],
              ["GitHub", site.github],
              ["Resume (PDF)", site.resume],
            ].map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex items-center gap-1 py-1 transition-colors hover:text-accent"
                >
                  {label}
                  <ArrowUpRightIcon size={14} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </MotionRoot>
  );
}
