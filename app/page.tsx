import {
  site,
  type Job,
  type Project,
  type PromptExample,
  type PromptPart,
} from "@/content/site";

/* Shared class names */
const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const textLink =
  "text-link underline decoration-1 underline-offset-4 hover:decoration-[3px]";
const heading = "text-4xl font-extrabold tracking-tight sm:text-5xl";
/* Left column for dates and names, right column for the content. */
const row = "grid gap-x-10 gap-y-3 md:grid-cols-[13rem_minmax(0,1fr)]";

/** Turns **text** into a highlight. */
function Marked({ text }: { text: string }) {
  return text
    .split("**")
    .map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

function Stack({ items }: { items: string[] }) {
  return (
    <p className="mt-2 text-base text-soft">
      <span className="sr-only">Built with </span>
      {items.join(", ")}
    </p>
  );
}

function Prompt({ part }: { part: PromptPart }) {
  if (typeof part === "string") return part;
  if ("attack" in part) {
    return (
      <del className="box-decoration-clone bg-stop-tint px-1 decoration-stop decoration-2">
        {part.attack}
      </del>
    );
  }
  return (
    <span className="bg-ink px-1.5 text-paper">{part.masked}</span>
  );
}

const resultColor: Record<PromptExample["result"], string> = {
  Allowed: "text-ok",
  Redacted: "text-warn",
  Blocked: "text-stop",
};

function Header() {
  return (
    <header className={`${wrap} pt-5 sm:pt-7`}>
      <nav aria-label="Main">
        <ul className="flex flex-wrap gap-x-5 gap-y-1 sm:justify-end sm:gap-x-7">
          {[
            ["Experience", "#experience"],
            ["Projects", "#projects"],
            ["Skills", "#skills"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="inline-block py-1.5 underline-offset-4 hover:underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Intro() {
  const { example } = site;
  return (
    <section aria-labelledby="name" className={`${wrap} pt-8 sm:pt-10`}>
      <h1
        id="name"
        className="-ml-[0.04em] text-[clamp(3.1rem,14.2vw,11.1rem)] leading-[0.88] font-extrabold tracking-[-0.03em]"
      >
        {site.name}
      </h1>

      <div className="mt-8 grid gap-12 lg:mt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <p className="max-w-[30ch] text-2xl leading-snug sm:text-[1.75rem]">
            {site.intro}
          </p>
          <p className="mt-4 max-w-[46ch] text-soft">{site.now}</p>
          <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <li className="basis-full sm:basis-auto">
              <a
                href={site.resume}
                className="inline-block bg-ink px-5 py-2.5 font-bold text-paper hover:bg-link"
              >
                Resume (PDF)
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={textLink}>
                Email
              </a>
            </li>
            <li>
              <a href={site.linkedin} className={textLink}>
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.github} className={textLink}>
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <figure aria-labelledby="example">
          <h2 id="example" className="font-bold">
            {example.heading}
          </h2>
          <ul className="mt-3 border-t border-rule">
            {example.prompts.map((item) => (
              <li
                key={item.result}
                className="grid gap-x-6 gap-y-1 border-b border-rule py-4 sm:grid-cols-[minmax(0,1fr)_11rem]"
              >
                <p className="text-xl leading-snug">
                  {item.prompt.map((part, i) => (
                    <Prompt key={i} part={part} />
                  ))}
                </p>
                <p className="text-base leading-snug text-soft">
                  <strong className={`${resultColor[item.result]} sm:block`}>
                    {item.result}
                    <span className="sm:sr-only">. </span>
                  </strong>
                  {item.why}
                </p>
              </li>
            ))}
          </ul>
          <figcaption className="mt-3 text-base text-soft">
            <a href="#projects" className={textLink}>
              {example.caption}
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function JobEntry({ job }: { job: Job }) {
  return (
    <li className={`${row} border-t border-rule py-8`}>
      <p className="text-soft md:pt-1">{job.dates}</p>
      <div>
        <h3 className="text-2xl leading-tight font-bold">
          {job.role}, <span className="font-normal">{job.company}</span>
        </h3>
        <p className="mt-1 text-soft">{job.place}</p>
        <ul className="mt-5 max-w-[68ch] space-y-6">
          {job.items.map((item) => (
            <li key={item.text}>
              {item.title && <h4 className="font-bold">{item.title}</h4>}
              <p>
                <Marked text={item.text} />
              </p>
              {item.stack && <Stack items={item.stack} />}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function ProjectEntry({ project }: { project: Project }) {
  return (
    <li className="border-t border-rule py-8">
      <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <h3 className="text-3xl leading-tight font-bold">{project.name}</h3>
          <p className="mt-3 max-w-[44ch] text-xl leading-snug">
            {project.summary}
          </p>
          <ul className="mt-5 space-y-2">
            {project.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={textLink}>
                  {link.label}
                </a>
                {link.note && (
                  <span className="block text-base text-soft">{link.note}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="max-w-[68ch]">
          <ul className="space-y-4">
            {project.points.map((point) => (
              <li key={point}>
                <Marked text={point} />
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <Stack items={project.stack} />
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="space-y-20 sm:space-y-28">
        <Intro />

        <section
          id="experience"
          aria-labelledby="experience-title"
          className={wrap}
        >
          <h2 id="experience-title" className={heading}>
            Experience
          </h2>
          <ol className="mt-7">
            {site.jobs.map((job) => (
              <JobEntry key={job.company} job={job} />
            ))}
          </ol>
        </section>

        <section id="projects" aria-labelledby="projects-title" className={wrap}>
          <h2 id="projects-title" className={heading}>
            Projects
          </h2>
          <ul className="mt-7">
            {site.projects.map((project) => (
              <ProjectEntry key={project.name} project={project} />
            ))}
          </ul>
        </section>

        <section id="skills" aria-labelledby="skills-title" className={wrap}>
          <h2 id="skills-title" className={heading}>
            Skills
          </h2>
          <dl className="mt-7">
            {site.skills.map((group) => (
              <div
                key={group.name}
                className={`${row} gap-y-1 border-t border-rule py-4`}
              >
                <dt className="font-bold">{group.name}</dt>
                <dd className="max-w-[68ch]">{group.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          id="education"
          aria-labelledby="education-title"
          className={wrap}
        >
          <h2 id="education-title" className={heading}>
            Education
          </h2>
          <ol className="mt-7">
            {site.education.map((item) => (
              <li
                key={item.degree}
                className={`${row} gap-y-1 border-t border-rule py-6`}
              >
                <p className="text-soft">{item.dates}</p>
                <div>
                  <h3 className="text-xl leading-snug font-bold">
                    {item.degree}
                  </h3>
                  <p>{item.school}</p>
                  {item.detail && (
                    <p className="mt-1 max-w-[68ch] text-soft">{item.detail}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer
        id="contact"
        className="mt-20 bg-band py-12 text-band-ink sm:mt-28 sm:py-16"
      >
        <div className={wrap}>
          <h2 className="text-xl font-bold">Contact</h2>
          <a
            href={`mailto:${site.email}`}
            className="mt-2 inline-block text-[clamp(1.15rem,5.1vw,3.75rem)] leading-tight font-extrabold tracking-tight underline decoration-2 underline-offset-[0.18em] outline-offset-8 hover:decoration-4 focus-visible:outline-band-ink"
          >
            {site.email}
          </a>
          <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-3">
            {[
              ["LinkedIn", site.linkedin],
              ["GitHub", site.github],
              ["Resume (PDF)", site.resume],
            ].map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-block py-1 underline decoration-1 underline-offset-4 hover:decoration-[3px] focus-visible:outline-band-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  );
}
