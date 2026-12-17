// ~/routes/projects.tsx
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import ProjectCards, {
  ProjectSpotlight,
} from "~/components/Projects/project-cards";
import { projectsData } from "~/utils/data";
import { cn } from "~/lib/utils";
import type { Route } from "../+types/root";

export function meta({}: Route.MetaArgs) {
 return [
    { title: "Adarsh Patel | Developer Portfolio" },
    {
      name: "description",
      content:
        "Explore Adarsh Patel's developer portfolio, software projects, technical skills and professional experience.",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: "https://theadarsh.vercel.app/",
    },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "TheAdarsh" },
    {
      property: "og:title",
      content: "Adarsh Patel | Developer Portfolio",
    },
    {
      property: "og:description",
      content:
        "Explore my software development projects, technical skills and experience.",
    },
    {
      property: "og:url",
      content: "https://theadarsh.vercel.app/",
    },
    {
      property: "og:image",
      content: "https://theadarsh.vercel.app/og-image.png",
    },
    { name: "twitter:card", content: "summary_large_image" },
    {
      name: "twitter:title",
      content: "Adarsh Patel | Developer Portfolio",
    },
    {
      name: "twitter:description",
      content: "Explore my projects and development portfolio.",
    },
    {
      name: "twitter:image",
      content: "https://theadarsh.vercel.app/og-image.png",
    },
  ];
}

const ALL = "All";

export default function Projects() {
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const set = new Set(projectsData.map((p) => p.category));
    return [ALL, ...Array.from(set)];
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = { [ALL]: projectsData.length };
    projectsData.forEach((p) => {
      map[p.category] = (map[p.category] ?? 0) + 1;
    });
    return map;
  }, []);

  const featured = useMemo(
    () => projectsData.find((p) => p.featured) ?? projectsData[0],
    [],
  );

  const isFiltering = category !== ALL || query.trim().length > 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projectsData.filter((p) => {
      const matchesCategory = category === ALL || p.category === category;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const gridProjects = isFiltering
    ? filtered
    : filtered.filter((p) => p.id !== featured?.id);

  const stats = [
    { value: String(projectsData.length), label: "Projects shipped" },
    {
      value: String(categories.length - 1),
      label: "Categories",
    },
    {
      value: String(projectsData.filter((p) => p.liveUrl).length),
      label: "Live deployments",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-primary">
      <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/resume"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary/50 transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to resume
          </Link>
        </motion.div>

        {/* Hero */}
        <motion.header
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 left-1/3 h-64 w-[30rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[110px]"
          />

          <span className="relative font-mono text-[11px] tracking-[0.3em] text-primary/40">
            03 — Selected Work
          </span>

          <h1 className="relative mt-3 text-5xl font-bold tracking-tight sm:text-6xl">
            Projects
          </h1>

          <p className="relative mt-4 max-w-2xl text-sm leading-relaxed text-primary/70 sm:text-base">
            Production platforms, real-time tools and AI infrastructure — built
            end to end, from requirement gathering to deployment.
          </p>

          {/* stats */}
          <div className="relative mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-primary/10 bg-primary/10">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-background px-4 py-5 sm:px-5 sm:py-6"
              >
                <div className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-primary/50">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.header>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mt-12 flex flex-col gap-4 border-t border-primary/10 pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors",
                  category === c
                    ? "border-primary bg-primary text-background"
                    : "border-primary/15 bg-card/40 text-primary/60 hover:border-primary/40 hover:text-primary",
                )}
              >
                {c}
                <span className="ml-1.5 opacity-60">{counts[c]}</span>
              </button>
            ))}
          </div>

          <div className="relative sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, tech…"
              className="h-10 w-full rounded-full border border-primary/15 bg-card/40 pl-10 pr-10 text-sm text-primary outline-none transition-colors placeholder:text-primary/40 focus:border-primary/40"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-primary/40 transition-colors hover:text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Content */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            {/* Spotlight */}
            {!isFiltering && featured && (
              <motion.div
                key="spotlight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mb-4"
              >
                <ProjectSpotlight project={featured} />
              </motion.div>
            )}

            {/* Grid */}
            {gridProjects.length > 0 && (
              <motion.div
                key={`grid-${category}-${query}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {!isFiltering && (
                  <div className="mb-4 flex items-center gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
                      More projects
                    </span>
                    <span className="h-px flex-1 bg-primary/10" />
                  </div>
                )}
                <ProjectCards projects={gridProjects} />
              </motion.div>
            )}

            {/* Empty state */}
            {gridProjects.length === 0 && (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-dashed border-primary/20 bg-card/30 px-6 py-16 text-center"
              >
                <p className="text-lg font-semibold tracking-tight">
                  No projects match that filter
                </p>
                <p className="mt-1 text-sm text-primary/60">
                  Try a different category or clear the search.
                </p>
                <button
                  onClick={() => {
                    setCategory(ALL);
                    setQuery("");
                  }}
                  className="mt-6 cursor-pointer rounded-full border border-primary/20 bg-primary/5 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-primary/80 transition-colors hover:bg-primary/10"
                >
                  Reset filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer CTA */}
        <div className="mt-20 flex flex-col items-start gap-4 border-t border-primary/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xl font-bold tracking-tight">
              Want the full story?
            </p>
            <p className="mt-1 text-sm text-primary/60">
              Read the resume or get in touch.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/50 px-4 py-2 text-sm text-primary/80 transition-colors hover:border-primary/40 hover:bg-primary/10"
            >
              Resume <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href="mailto:a.patel3348@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/50 px-4 py-2 text-sm text-primary/80 transition-colors hover:border-primary/40 hover:bg-primary/10"
            >
              Email <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
