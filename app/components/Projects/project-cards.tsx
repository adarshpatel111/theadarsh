// components/Projects/project-cards.tsx
import { motion } from "framer-motion";
import { ExternalLink, ArrowRight, ArrowUpRight } from "lucide-react";
import { Fragment } from "react";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";
import { Link } from "react-router";
import { projectsData, type Project } from "~/utils/data";

/* ------------------------------------------------------------------ */
/*  Status + complexity helpers                                       */
/* ------------------------------------------------------------------ */

type Status = "live" | "private" | "archive";

function getStatus(project: Project): Status {
  if (project.liveUrl) return "live";
  if (project.date.includes("2023")) return "archive";
  return "private";
}

const statusStyles: Record<Status, { dot: string; label: string }> = {
  live: { dot: "bg-emerald-500", label: "Live" },
  private: { dot: "bg-amber-500", label: "Private" },
  archive: { dot: "bg-primary/40", label: "Archive" },
};

function complexity(project: Project): number {
  const n = project.technologies.length;
  if (n >= 9) return 5;
  if (n >= 7) return 4;
  if (n >= 5) return 3;
  if (n >= 3) return 2;
  return 1;
}

/* ------------------------------------------------------------------ */
/*  Card                                                              */
/* ------------------------------------------------------------------ */

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const status = getStatus(project);
  const dots = complexity(project);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{
        duration: 0.45,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-primary/10 bg-card/50 p-6 transition-colors duration-300 hover:border-primary/30"
    >
      {/* corner brackets */}
      <span className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-primary/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-primary/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-primary/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-primary/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* pattern */}
      <div className="pointer-events-none absolute -bottom-6 -right-6 opacity-25 transition-opacity duration-500 group-hover:opacity-55">
        {project.pattern}
      </div>

      {/* top meta row */}
      <div className="relative flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.25em] text-primary/35">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-primary/50">
          <span className={cn("h-1.5 w-1.5 rounded-full", statusStyles[status].dot)} />
          {statusStyles[status].label}
        </span>
      </div>

      {/* icon + category */}
      <div className="relative mt-6 flex items-center gap-3">
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            project.iconBg,
          )}
        >
          {project.icon}
        </div>
        <span className="rounded-full border border-primary/15 bg-primary/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-primary/60">
          {project.category}
        </span>
      </div>

      {/* title + description */}
      <h3 className="relative mt-5 text-lg font-bold leading-snug tracking-tight">
        {project.title}
      </h3>
      <p className="relative mt-2 line-clamp-3 text-sm leading-relaxed text-primary/70">
        {project.description}
      </p>

      {/* tech */}
      <div className="relative mt-5 flex flex-wrap gap-1.5">
        {project.technologies.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-primary/10 bg-primary/5 px-2 py-0.5 font-mono text-[11px] text-primary/65"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 5 && (
          <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-primary/35">
            +{project.technologies.length - 5}
          </span>
        )}
      </div>

      {/* footer: year + complexity + actions */}
      <div className="relative mt-auto pt-6">
        <div className="mb-4 flex items-center justify-between border-t border-primary/10 pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-primary/40">
            {project.date}
          </span>
          <span
            className="flex items-center gap-1"
            title={`Complexity ${dots}/5`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1 w-1 rounded-full",
                  i < dots ? "bg-primary/70" : "bg-primary/15",
                )}
              />
            ))}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="gap-1.5">
            <Link to={`/projects/${project.id}`}>
              Case study
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
          {project.liveUrl && (
            <Button asChild size="sm" variant="outline" className="gap-1.5">
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                <ExternalLink className="h-3.5 w-3.5" />
                Live
              </a>
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/*  Architecture flow (featured project)                              */
/* ------------------------------------------------------------------ */

const ARCH = [
  "Browser",
  "SSE Stream",
  "Route Handler",
  "Provider Gateway",
  "OpenAI · Claude · Gemini",
];

function ArchitectureFlow() {
  return (
    <div className="rounded-2xl border border-primary/10 bg-primary/[0.03] p-4">
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
        Data flow
      </span>

      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-3">
        {ARCH.map((node, i) => (
          <Fragment key={node}>
            <span className="rounded-lg border border-primary/15 bg-background/60 px-3 py-1.5 font-mono text-[11px] text-primary/80">
              {node}
            </span>
            {i < ARCH.length - 1 && (
              <span className="font-mono text-[11px] text-primary/30">──▶</span>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Spotlight                                                         */
/* ------------------------------------------------------------------ */

export function ProjectSpotlight({ project }: { project: Project }) {
  const status = getStatus(project);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-3xl border border-primary/15 bg-card/50"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-primary px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-background">
              Featured
            </span>
            <span className="rounded-full border border-primary/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-primary/60">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-primary/50">
              <span className={cn("h-1.5 w-1.5 rounded-full", statusStyles[status].dot)} />
              {statusStyles[status].label}
            </span>
          </div>

          <h3 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
            {project.title}
          </h3>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary/70">
            {project.description}
          </p>

          <div className="mt-6">
            <ArchitectureFlow />
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.slice(0, 8).map((t) => (
              <span
                key={t}
                className="rounded-md border border-primary/10 bg-primary/5 px-2.5 py-1 font-mono text-[11px] text-primary/70"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="gap-2">
              <Link to={`/projects/${project.id}`}>
                View case study
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            {project.liveUrl && (
              <Button asChild size="lg" variant="outline" className="gap-2">
                <a href={project.liveUrl} target="_blank" rel="noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  Live demo
                </a>
              </Button>
            )}
          </div>
        </div>

        {/* highlights */}
        <div className="relative rounded-2xl border border-primary/10 bg-background/40 p-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
            Highlights
          </span>
          <ul className="mt-4 space-y-3">
            {project.features.slice(0, 4).map((f, i) => (
              <li
                key={i}
                className="flex gap-3 text-sm leading-relaxed text-primary/75"
              >
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-primary/50" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="pointer-events-none absolute -bottom-6 -right-6 opacity-40">
            {project.pattern}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/*  Grid                                                              */
/* ------------------------------------------------------------------ */

export default function ProjectCards({
  projects = projectsData,
  className,
}: {
  projects?: Project[];
  className?: string;
}) {
  if (!projects.length) return null;

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  );
}

export { statusStyles, getStatus };