import { useEffect, useState } from "react";
import HeroSplitReveal from "../ui/devsloka-ui/HeroSplitReveal";
import { cn } from "~/lib/utils";

const HeroSection = () => {
  const [ist, setIst] = useState("--:--");

  useEffect(() => {
    const tick = () =>
      setIst(
        new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "Asia/Kolkata",
        }),
      );
    tick();
    const t = setInterval(tick, 30_000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative isolate w-full overflow-hidden pt-20 sm:pt-24">
      {/* Thin editorial status bar — sits in flow, never overlaps */}
      <div className="border-y border-primary/10 bg-background/40">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-primary/50 sm:px-8">
          <span className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            Available
          </span>
          <span className="hidden md:inline">03+ yrs · MERN · Next.js · AI</span>
          <span>Vadodara · {ist} IST</span>
        </div>
      </div>

      {/* Hero content — safe height that accounts for fixed navbar + status bar */}
      <div className="relative min-h-[calc(100svh-10rem)]">
        <Spotlight
          className="-top-40 left-0 md:-top-20 md:left-60"
          fill="white"
        />

        {/* Editorial index — pinned to top-left corner */}
        <div className="pointer-events-none absolute left-5 top-6 z-10 font-mono text-[11px] tracking-[0.3em] text-primary/35 sm:left-8 sm:top-8">
          00 — Introduction
        </div>

        <HeroSplitReveal />
      </div>
    </section>
  );
};

export default HeroSection;

type SpotlightProps = {
  className?: string;
  fill?: string;
};

const Spotlight = ({ className, fill }: SpotlightProps) => {
  return (
    <svg
      className={cn(
        "animate-spotlight pointer-events-none absolute h-[169%] w-[138%] opacity-0 lg:w-[84%]",
        className,
      )}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 3787 2842"
      fill="none"
      aria-hidden="true"
    >
      <g filter="url(#filter)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill={fill || "white"}
          fillOpacity="0.21"
        />
      </g>
      <defs>
        <filter
          id="filter"
          x="0.860352"
          y="0.838989"
          width="3785.16"
          height="2840.26"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="151"
            result="effect1_foregroundBlur_1065_8"
          />
        </filter>
      </defs>
    </svg>
  );
};