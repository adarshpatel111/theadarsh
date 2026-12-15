import { projectsData } from "~/utils/data";
import { ExternalLink, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";
import { motion } from "framer-motion";
import { Link } from "react-router";

function getStatus(project: (typeof projectsData)[number]) {
  if (project.liveUrl) return "live";
  if (project.date.includes("2023")) return "archive";
  return "private";
}

const statusStyles = {
  live: { dot: "bg-emerald-500", label: "Live" },
  private: { dot: "bg-amber-500", label: "Private" },
  archive: { dot: "bg-primary/40", label: "Archive" },
} as const;

function complexity(count: number) {
  if (count >= 9) return 5;
  if (count >= 7) return 4;
  if (count >= 5) return 3;
  if (count >= 3) return 2;
  return 1;
}

const ProjectSection = () => {
  const featured = projectsData.slice(0, 3);

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Section header — editorial index */}
        <div className="mb-12 flex items-end justify-between gap-6 border-t border-primary/10 pt-10">
          <div>
            <span className="font-mono text-[11px] tracking-[0.3em] text-primary/35">
              02 — Featured Work
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Selected projects
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary/65">
              A few production platforms and tools I&apos;ve shipped end to end.
            </p>
          </div>
          <Link
            to="/projects"
            className="hidden shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-primary/50 transition-colors hover:text-primary sm:inline-flex"
          >
            All projects
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Cards — unique treatment matching the projects page */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => {
            const status = getStatus(project);
            const dots = complexity(project.technologies.length);
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-primary/10 bg-card/50 p-6 transition-colors duration-300 hover:border-primary/30"
              >
                {/* corner brackets */}
                <span className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-primary/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-primary/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-primary/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-primary/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* pattern */}
                <div className="pointer-events-none absolute -bottom-6 -right-6 opacity-25 transition-opacity duration-500 group-hover:opacity-55">
                  {project.pattern}
                </div>

                {/* top row: index + status */}
                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.25em] text-primary/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-primary/50">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        statusStyles[status].dot,
                      )}
                    />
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
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-primary/10 bg-primary/5 px-2 py-0.5 font-mono text-[11px] text-primary/65"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-primary/35">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* footer: date + complexity + actions */}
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
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="gap-1.5"
                      >
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom editorial row — replaces the centered button */}
        <div className="mt-12">
          <Link
            to="/projects"
            className="group flex items-center justify-between rounded-2xl border border-primary/10 bg-card/40 px-6 py-5 transition-all hover:border-primary/30 hover:bg-primary/[0.04]"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
                Full archive
              </div>
              <div className="mt-1 text-lg font-bold tracking-tight">
                View all {projectsData.length} projects
              </div>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 text-primary/70 transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-background">
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;