// ~/components/ui/devsloka-ui/FloatingSkillsShowcase.tsx
import type React from "react";
import { motion } from "framer-motion";
import {
  SiHtml5, SiJavascript, SiTypescript, SiExpress, SiVite,
  SiMui, SiTailwindcss, SiFirebase, SiReactrouter,
} from "react-icons/si";
import { TbBrandNextjs, TbBrandRedux } from "react-icons/tb";
import { RiCss3Fill } from "react-icons/ri";
import { FaReact } from "react-icons/fa";
import { BiLogoMongodb, BiLogoPostgresql } from "react-icons/bi";
import { CgVercel } from "react-icons/cg";
import { cn } from "~/lib/utils";

type Skill = {
  name: string;
  Icon: React.ComponentType<{ className?: string }>;
  color: string;
  docs: string;
};

type Category = {
  key: string;
  label: string;
  skills: Skill[];
};

const CATEGORIES: Category[] = [
  {
    key: "frontend",
    label: "Frontend",
    skills: [
      { name: "React",      Icon: FaReact,       color: "text-sky-500",    docs: "https://react.dev" },
      { name: "Next.js",    Icon: TbBrandNextjs, color: "text-primary",    docs: "https://nextjs.org" },
      { name: "TypeScript", Icon: SiTypescript,  color: "text-blue-600",   docs: "https://typescriptlang.org" },
      { name: "JavaScript", Icon: SiJavascript,  color: "text-yellow-500", docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    ],
  },
  {
    key: "backend",
    label: "Backend",
    skills: [
      { name: "Express",    Icon: SiExpress,        color: "text-primary",   docs: "https://expressjs.com" },
      { name: "MongoDB",    Icon: BiLogoMongodb,    color: "text-green-600", docs: "https://mongodb.com" },
      { name: "PostgreSQL", Icon: BiLogoPostgresql, color: "text-sky-700",   docs: "https://postgresql.org" },
      { name: "Firebase",   Icon: SiFirebase,       color: "text-amber-500", docs: "https://firebase.google.com" },
    ],
  },
  {
    key: "ui",
    label: "UI / Styling",
    skills: [
      { name: "HTML5",    Icon: SiHtml5,       color: "text-orange-500", docs: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { name: "CSS3",     Icon: RiCss3Fill,    color: "text-blue-500",   docs: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      { name: "Tailwind", Icon: SiTailwindcss, color: "text-cyan-400",   docs: "https://tailwindcss.com" },
      { name: "MUI",      Icon: SiMui,         color: "text-blue-500",   docs: "https://mui.com" },
    ],
  },
  {
    key: "tooling",
    label: "Tooling",
    skills: [
      { name: "Redux",  Icon: TbBrandRedux,  color: "text-purple-600", docs: "https://redux.js.org" },
      { name: "Router", Icon: SiReactrouter, color: "text-red-500",    docs: "https://reactrouter.com" },
      { name: "Vite",   Icon: SiVite,        color: "text-purple-500", docs: "https://vitejs.dev" },
      { name: "Vercel", Icon: CgVercel,      color: "text-primary",    docs: "https://vercel.com" },
    ],
  },
];

const TOTAL_SKILLS = CATEGORIES.reduce((n, c) => n + c.skills.length, 0);

/* ---------------- Tile shell ---------------- */

function Tile({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-primary/10 bg-card/50 p-5 transition-colors duration-300 hover:border-primary/25",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Section ---------------- */

export function FloatingSkillsShowcase() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Editorial header */}
        <div className="mb-12 flex items-end justify-between gap-6 border-t border-primary/10 pt-10">
          <div>
            <span className="font-mono text-[11px] tracking-[0.3em] text-primary/35">
              01 — Stack
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Toolchain
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary/65">
              The tools I reach for every day, organised by layer. Click any
              tile to open its docs.
            </p>
          </div>
          <span className="hidden pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40 sm:block">
            {CATEGORIES.length} layers · {TOTAL_SKILLS} tools
          </span>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-3 [grid-auto-flow:dense] sm:grid-cols-2 lg:grid-cols-4">
          {/* HERO — 2×2 */}
          <Tile className="p-6 sm:col-span-2 sm:p-8 lg:col-span-2 lg:row-span-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
            />

            <div className="relative flex h-full flex-col">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary/40">
                Full Stack Developer
              </span>

              <h3 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl">
                Building across
                <br />
                <span className="text-primary/50">the full stack.</span>
              </h3>

              {/* Category bars — label + inline icons */}
              <div className="mt-8 space-y-3">
                {CATEGORIES.map((cat, i) => (
                  <motion.div
                    key={cat.key}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: 0.2 + i * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-center gap-4"
                  >
                    <span className="w-24 shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-primary/50">
                      {cat.label}
                    </span>
                    <div className="flex flex-1 flex-wrap items-center gap-2">
                      {cat.skills.map((skill) => {
                        const Icon = skill.Icon;
                        return (
                          <Icon
                            key={skill.name}
                            className={cn("h-5 w-5", skill.color)}
                          />
                        );
                      })}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Tile>

          {/* STAT — total tools */}
          <Tile delay={0.1} className="sm:col-span-1 lg:col-span-1">
            <div className="flex h-full flex-col justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
                Total
              </span>
              <div>
                <div className="text-4xl font-bold tracking-tight sm:text-5xl">
                  {TOTAL_SKILLS}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-primary/50">
                  Tools in stack
                </div>
              </div>
            </div>
          </Tile>

          {/* STAT — years of experience */}
          <Tile delay={0.15} className="sm:col-span-1 lg:col-span-1">
            <div className="flex h-full flex-col justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
                Experience
              </span>
              <div>
                <div className="text-4xl font-bold tracking-tight sm:text-5xl">
                  3+
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-primary/50">
                  Years production
                </div>
              </div>
            </div>
          </Tile>

          {/* FOCUS — 2×1 */}
          <Tile delay={0.2} className="sm:col-span-2 lg:col-span-2">
            <div className="flex h-full flex-col">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
                Currently exploring
              </span>
              <h4 className="mt-3 text-lg font-bold leading-snug tracking-tight">
                AI applications
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-primary/65">
                Multi-provider LLM integration, streaming responses and BYOK
                key security.
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {["OpenAI", "Claude", "Gemini", "DeepSeek", "Groq"].map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-primary/15 bg-primary/5 px-2.5 py-0.5 font-mono text-[10px] text-primary/70"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </Tile>

          {/* CATEGORY TILES — 2×1 each */}
          {CATEGORIES.map((cat, i) => (
            <Tile
              key={cat.key}
              delay={0.25 + i * 0.05}
              className="sm:col-span-2 lg:col-span-2"
            >
              <div className="mb-4 flex items-baseline justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/60">
                  {cat.label}
                </span>
                <span className="font-mono text-[10px] text-primary/30">
                  {String(cat.skills.length).padStart(2, "0")}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {cat.skills.map((skill) => {
                  const Icon = skill.Icon;
                  return (
                    <a
                      key={skill.name}
                      href={skill.docs}
                      target="_blank"
                      rel="noreferrer"
                      className="group/skill flex flex-col items-center gap-1.5 rounded-lg p-2 transition-colors hover:bg-primary/5"
                    >
                      <Icon
                        className={cn(
                          "h-6 w-6 transition-transform duration-200 group-hover/skill:scale-110",
                          skill.color,
                        )}
                      />
                      <span className="text-center text-[10px] font-medium leading-tight text-primary/70 transition-colors group-hover/skill:text-primary">
                        {skill.name}
                      </span>
                    </a>
                  );
                })}
              </div>
            </Tile>
          ))}
        </div>

        {/* Footer strip */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-primary/45">
          <span className="inline-flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            All tools active
          </span>
          <span className="hidden sm:inline">
            {CATEGORIES.length} layers · {TOTAL_SKILLS} tools
          </span>
          <span>Click any tile → docs</span>
        </div>
      </div>
    </section>
  );
}