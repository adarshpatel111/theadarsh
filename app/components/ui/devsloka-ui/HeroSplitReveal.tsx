import { motion } from "framer-motion";
import { Button } from "~/components/ui/button";
import { ArrowRight } from "lucide-react";
import { TextEffect } from "./TextEffect";
import { Link } from "react-router";
import { useTheme } from "~/components/theme-provider"; // ← fixed import

const stats = [
  { value: "3+", label: "Years" },
  { value: "7", label: "Projects" },
  { value: "16", label: "Skills" },
];

export default function HeroSplitReveal() {
  const { theme } = useTheme();

  return (
    <motion.div className="relative w-full overflow-hidden">
      {/* Background diagonal lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="diagonalLines"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="40"
                stroke={
                  theme === "dark"
                    ? "rgba(124, 58, 237, 0.05)"
                    : "rgba(79, 70, 229, 0.05)"
                }
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diagonalLines)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-10rem)] max-w-6xl grid-cols-1 gap-8 px-5 lg:grid-cols-2 lg:gap-12 lg:px-8">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center py-12 lg:py-16"
        >
          <span className="font-mono text-[11px] tracking-[0.3em] text-primary/40">
            00 — Introduction
          </span>

          {/* status pill */}
          <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs text-primary/80">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            Hey, I&apos;m Adarsh
          </span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
          >
            I build{" "}
            <span className="text-primary/50">
              <TextEffect
                words={["modern", "interactive", "resilient"]}
                effect="morph"
                duration={2400}
                textClassName="font-bold"
              />
            </span>
            <br />
            web applications.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 max-w-xl text-sm leading-relaxed text-primary/70 sm:text-base"
          >
            Full Stack Developer with 3+ years of production experience on MERN
            and Next.js. I&apos;ve shipped e-commerce, banking, solar
            operations and AI platforms end to end. Recent focus on multi-
            provider LLM integration, streaming, and BYOK key security.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button asChild size="lg" className="gap-2">
              <Link to="/contact-me">
                Get in touch
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link to="/resume">View resume</Link>
            </Button>
          </motion.div>

          {/* Stats grid — same language as resume page */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-14 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-primary/10 bg-primary/10"
          >
            {stats.map((s) => (
              <div key={s.label} className="bg-background px-4 py-5">
                <div className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-primary/50">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT — terminal card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center py-12 lg:py-16"
        >
          <div className="relative w-full max-w-md">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="overflow-hidden rounded-2xl border border-primary/10 bg-card/50 shadow-xl"
            >
              {/* title bar */}
              <div className="flex items-center justify-between border-b border-primary/10 px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
                  adarsh.ts
                </span>
              </div>

              {/* code */}
              <pre className="overflow-x-auto p-5 font-mono text-[12px] leading-relaxed sm:text-[13px]">
{`const developer = {
  name: "Adarsh Patel",
  role: "Full Stack Developer",
  stack: ["React", "Next.js", "Node", "MongoDB"],
  focus: "AI applications",
  security: ["JWT", "AES-256-GCM", "RLS"],
  location: "Vadodara, IN",
  status: "open to work",
};`}
              </pre>
            </motion.div>

            {/* decorative rings */}
            <motion.div
              aria-hidden="true"
              className="absolute -left-6 -top-6 -z-10 h-24 w-24 rounded-full border border-primary/10"
              animate={{ scale: [1, 1.05, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden="true"
              className="absolute -bottom-6 -right-6 -z-10 h-24 w-24 rounded-full border border-primary/10"
              animate={{ scale: [1, 1.05, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 6, repeat: Infinity, delay: 1, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}