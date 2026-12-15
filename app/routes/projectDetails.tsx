// routes/projects.$id.tsx  (drop-in replacement for the detail page)
import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";
import { projectsData } from "~/utils/data";
import { getStatus, statusStyles } from "~/components/Projects/project-cards";
import type { Route } from "../+types/root";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Adarsh || Project Details" },
    { name: "description", content: "Project case study by Adarsh Patel." },
  ];
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                           */
/* ------------------------------------------------------------------ */

const Reveal = ({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const Screenshot = ({ src, alt }: { src: string; alt: string }) => {
  const [failed, setFailed] = useState(false);
  return (
    <div className="group relative aspect-video overflow-hidden rounded-xl border border-primary/10 bg-card/40">
      {failed ? (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/10 via-transparent to-transparent">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
            Preview unavailable
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}
    </div>
  );
};

const Block = ({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) => (
  <Reveal>
    <section className="border-t border-primary/10 pt-10">
      <div className="mb-6 flex items-baseline gap-3">
        <span className="font-mono text-[10px] tracking-[0.25em] text-primary/35">
          {index}
        </span>
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
          {title}
        </h2>
      </div>
      {children}
    </section>
  </Reveal>
);

const Bullet = ({ children }: { children: React.ReactNode }) => (
  <li className="flex gap-3 text-sm leading-relaxed text-primary/80">
    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-primary/50" />
    <span>{children}</span>
  </li>
);

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-6">
        <div className="text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary/40">
            404
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">
            Project not found
          </h1>
          <p className="mt-2 text-sm text-primary/60">
            That case study doesn&apos;t exist or has been moved.
          </p>
          <Button asChild className="mt-8 gap-2">
            <Link to="/projects">
              <ArrowLeft className="h-4 w-4" />
              All projects
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const index = projectsData.findIndex((p) => p.id === project.id);
  const total = projectsData.length;
  const prev = projectsData[(index - 1 + total) % total];
  const next = projectsData[(index + 1) % total];
  const status = getStatus(project);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-primary">
      <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
        {/* breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary/50"
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Projects
          </Link>
          <span className="text-primary/25">/</span>
          <span className="truncate text-primary/40">{project.title}</span>
        </motion.nav>

        {/* header */}
        <motion.header
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 right-0 h-64 w-96 rounded-full bg-primary/10 blur-[110px]"
          />

          <div className="relative flex flex-wrap items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.25em] text-primary/35">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-primary/60">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-primary/50">
              <span className={cn("h-1.5 w-1.5 rounded-full", statusStyles[status].dot)} />
              {statusStyles[status].label}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-primary/40">
              {project.date}
            </span>
          </div>

          <div className="relative mt-6 flex items-start gap-4">
            <div
              className={cn(
                "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl",
                project.iconBg,
              )}
            >
              {project.icon}
            </div>
            <div>
              <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary/70 sm:text-base">
                {project.description}
              </p>
            </div>
          </div>

          <div className="relative mt-7 flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="rounded-md border border-primary/10 bg-primary/5 px-2.5 py-1 font-mono text-[11px] text-primary/70"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="relative mt-8 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <Button asChild size="lg" className="gap-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live demo
                </a>
              </Button>
            ) : (
              <span className="inline-flex items-center rounded-full border border-primary/15 bg-card/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-primary/50">
                Private / NDA
              </span>
            )}
            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link to="/projects">
                <ArrowLeft className="h-4 w-4" />
                Back to projects
              </Link>
            </Button>
          </div>
        </motion.header>

        {/* body */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_18rem]">
          <div className="space-y-12">
            {project.overview && project.overview.length > 0 && (
              <Block index="01" title="Project overview">
                <ul className="space-y-3">
                  {project.overview.map((item, i) => (
                    <Bullet key={i}>{item}</Bullet>
                  ))}
                </ul>
              </Block>
            )}

            {project.features && project.features.length > 0 && (
              <Block index="02" title="Key features">
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.features.map((f, i) => (
                    <div
                      key={i}
                      className="flex gap-3 rounded-xl border border-primary/10 bg-card/40 p-4 text-sm leading-relaxed text-primary/75 transition-colors hover:border-primary/30"
                    >
                      <span className="pt-0.5 font-mono text-[10px] text-primary/30">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </Block>
            )}

            {project.technicalDetails && project.technicalDetails.length > 0 && (
              <Block index="03" title="Technical details">
                <ul className="grid gap-2 sm:grid-cols-2">
                  {project.technicalDetails.map((d, i) => (
                    <li
                      key={i}
                      className="rounded-lg border border-primary/10 bg-card/40 px-3.5 py-2.5 text-sm text-primary/75"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            {project.challenges &&
              project.challenges.length > 0 &&
              project.solutions &&
              project.solutions.length > 0 && (
                <Block index="04" title="Challenges & solutions">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-primary/10 bg-card/40 p-5">
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary/50">
                        Challenges
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {project.challenges.map((c, i) => (
                          <Bullet key={i}>{c}</Bullet>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-primary/15 bg-primary/[0.04] p-5">
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary/50">
                        Solutions
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {project.solutions.map((s, i) => (
                          <Bullet key={i}>{s}</Bullet>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Block>
              )}
          </div>

          {/* sidebar */}
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="space-y-6 rounded-2xl border border-primary/10 bg-card/40 p-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
                  Quick facts
                </span>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-primary/55">Category</dt>
                    <dd className="text-right text-primary/85">
                      {project.category}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-primary/55">Date</dt>
                    <dd className="text-right text-primary/85">
                      {project.date}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-primary/55">Stack size</dt>
                    <dd className="text-right text-primary/85">
                      {project.technologies.length} technologies
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-primary/55">Status</dt>
                    <dd className="flex items-center gap-1.5 text-right text-primary/85">
                      <span className={cn("h-1.5 w-1.5 rounded-full", statusStyles[status].dot)} />
                      {statusStyles[status].label}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border-t border-primary/10 pt-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
                  Links
                </span>
                <div className="mt-4 space-y-2">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-primary/15 bg-background/40 px-3.5 py-2.5 text-sm text-primary/85 transition-colors hover:border-primary/40 hover:bg-primary/5"
                    >
                      Live demo
                      <ArrowUpRight className="h-4 w-4 text-primary/50" />
                    </a>
                  ) : (
                    <p className="rounded-xl border border-dashed border-primary/15 px-3.5 py-2.5 text-xs text-primary/50">
                      No public link available for this project.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* screenshots */}
        {project.screenshots && project.screenshots.length > 0 && (
          <div className="mt-16">
            <Reveal>
              <div className="mb-6 flex items-baseline gap-3 border-t border-primary/10 pt-10">
                <span className="font-mono text-[10px] tracking-[0.25em] text-primary/35">
                  05
                </span>
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                  Screenshots
                </h2>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {project.screenshots.map((src, i) => (
                <Reveal key={`${src}-${i}`} delay={i * 0.06}>
                  <Screenshot
                    src={src}
                    alt={`${project.title} screenshot ${i + 1}`}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {/* prev / next */}
        {total > 1 && (
          <div className="mt-20 grid gap-4 border-t border-primary/10 pt-10 sm:grid-cols-2">
            <Link
              to={`/projects/${prev.id}`}
              className="group rounded-2xl border border-primary/10 bg-card/40 p-5 transition-all hover:-translate-y-0.5 hover:border-primary/30"
            >
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                Previous
              </span>
              <p className="mt-2 text-lg font-bold tracking-tight">
                {prev.title}
              </p>
              <p className="mt-1 text-sm text-primary/55">{prev.category}</p>
            </Link>

            <Link
              to={`/projects/${next.id}`}
              className="group rounded-2xl border border-primary/10 bg-card/40 p-5 text-right transition-all hover:-translate-y-0.5 hover:border-primary/30"
            >
              <span className="flex items-center justify-end gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
                Next
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <p className="mt-2 text-lg font-bold tracking-tight">
                {next.title}
              </p>
              <p className="mt-1 text-sm text-primary/55">{next.category}</p>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}