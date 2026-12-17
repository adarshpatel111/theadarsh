import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  FiDownloadCloud,
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiGlobe,
  FiArrowUp,
  FiArrowUpRight,
} from "react-icons/fi";
import type { Route } from "../+types/root";
import { Button } from "~/components/ui/button";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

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

/* ------------------------------------------------------------------ */
/*  DATA                                                              */
/* ------------------------------------------------------------------ */

const profile = {
  name: "Adarsh Patel",
  role: "Full Stack Developer",
  stack: "MERN · Next.js · AI Applications",
  summary:
    "Full Stack Developer with 3+ years of experience building and shipping production web applications on the MERN and Next.js stacks. Delivered e-commerce, banking, solar operations and marketing platforms for client businesses, owning features end to end from requirement gathering to deployment. Recent focus on AI application engineering: multi-provider LLM integration, streaming token delivery, BYOK key security, and usage metering. Strong in React and TypeScript on the front end; Node.js, PostgreSQL and MongoDB on the back end.",
  email: "a.patel3348@gmail.com",
  phone: "+91 7874319847",
  location: "Vadodara, Gujarat, India",
  github: "https://github.com/adarshpatel111",
  linkedin: "https://linkedin.com/in/adarsh-patel-5b219a376",
  website: "https://theadarsh.vercel.app",
  resumeFile: "/adarsh's_Resume.pdf",
};

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "6", label: "Client Platforms" },
  { value: "8", label: "AI Providers" },
  { value: "20+", label: "Core Technologies" },
];

const NAV = [
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
];

const contacts = [
  { icon: FiMail, label: profile.email, href: `mailto:${profile.email}` },
  {
    icon: FiPhone,
    label: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
  { icon: FiMapPin, label: profile.location },
  { icon: FiGithub, label: "GitHub", href: profile.github },
  { icon: FiLinkedin, label: "LinkedIn", href: profile.linkedin },
  { icon: FiGlobe, label: "Portfolio", href: profile.website },
];

const skillGroups = [
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js 15 (App Router)",
      "React 19",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux",
      "Redux Toolkit",
      "Tailwind CSS",
      "Material UI",
      "HTML5",
      "CSS3",
      "Monaco Editor",
    ],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "Next.js Route Handlers",
      "REST API Design",
      "Server-Sent Events (SSE)",
      "JWT & OTP Authentication",
      "RBAC",
      "PDF Generation",
    ],
  },
  {
    label: "AI / LLM",
    wide: true,
    items: [
      "OpenAI API",
      "Anthropic Claude API",
      "Google Gemini API",
      "OpenRouter",
      "Groq",
      "Mistral",
      "DeepSeek",
      "xAI",
      "Multi-Provider Gateway",
      "Streaming Responses",
      "System Prompt Design",
      "Reasoning Traces",
      "Token Counting & Usage Metering",
      "BYOK Architecture",
    ],
  },
  {
    label: "Databases",
    items: [
      "MongoDB",
      "PostgreSQL",
      "Supabase",
      "Row-Level Security",
      "tsvector / GIN Full-Text Search",
      "Microsoft SQL Server",
    ],
  },
  {
    label: "Security",
    items: [
      "AES-256-GCM Encryption",
      "scrypt Hashing",
      "CSRF Protection (Double-Submit Cookie)",
      "HTTP-Only Cookies",
      "Security Headers",
      "Token Expiry",
      "RLS Policies",
    ],
  },
  {
    label: "DevOps & Tools",
    items: [
      "Git",
      "GitHub Actions",
      "Vercel",
      "Render",
      "Cloudflare",
      "Firebase",
      "Supabase",
      "Sentry",
      "Stripe",
      "MSG91",
      "Google Analytics",
      "Leaflet.js",
      "CI/CD",
    ],
  },
];

const experiences = [
  {
    position: "MERN Stack Developer",
    company: "Bapa Sitaram Innovation and Technology",
    location: "Vadodara, Gujarat",
    duration: "May 2023 – Present",
    points: [
      "Delivered production web platforms for multiple client businesses (RGAV Ayurveda, BSRE, BSIT Solar, Yantram) using React, TypeScript, Node.js, Express, MongoDB and SQL Server, owning features from stakeholder requirement gathering through deployment.",
      "Built a full e-commerce storefront (RGAV Ayurveda) with product catalogue, infinite carousel merchandising, advanced price/category/popularity filtering, cart and wishlist CRUD, a customer review system, and JWT authentication with HTTP-only cookies plus Stripe payment integration.",
      "Engineered a solar operations admin panel (BSSP) with role-based access control across Admin, Branch Manager and Agent roles, a multi-step quotation engine for residential and commercial installations, server-side PDF generation with cloud storage, and phase-based project tracking.",
      "Implemented an OTP-authenticated banking portal (BSCCL) for cooperative account holders using MSG91 and JWT sessions, with conditional page-level access control, automatic logout, and hardened HTTP security headers.",
      "Optimized delivery of marketing sites (BSRE, BSIT Solar) with SEO metadata and structured data, image optimization and lazy loading, and Leaflet.js interactive branch mapping, deployed to Vercel on custom domains.",
      "Worked across the full SDLC in a cross-functional team: API design, reusable component libraries, code review, debugging, testing and release maintenance.",
    ],
  },
];

const featuredProject = {
  title: "Vidura AI — Multi-Provider AI Chat Workspace",
  tag: "AI Platform",
  link: "https://ai-vidura.vercel.app",
  summary:
    "A provider-agnostic AI chat workspace that unifies OpenAI, Anthropic, Gemini and OpenAI-compatible providers behind a single streaming protocol.",
  tech: [
    "Next.js 15",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "Supabase",
    "PostgreSQL",
    "OpenAI",
    "Anthropic",
    "Google Gemini",
    "Server-Sent Events",
  ],
  points: [
    "Architected a provider-agnostic AI gateway that normalizes OpenAI SSE, Anthropic events and Gemini chunks into a single ProviderChunk contract, re-emitted to the client as one unified SSE protocol, so adding a model provider requires one adapter and no UI change.",
    "Implemented BYOK (Bring Your Own Key) with AES-256-GCM server-side encryption; keys decrypt only inside the provider-resolution step and are never exposed to the browser.",
    "Built abort-safe streaming persistence that saves partial assistant content and token usage exactly once, using a persisted flag, abort listener and transform-stream flush/cancel handling.",
    "Shipped per-conversation system instructions merged with a global profile prompt, temperature and max-token controls, a reasoning-trace viewer for thinking models, and a streamed token estimator driving usage analytics and monthly message limits.",
    "Delivered full-text message search on Postgres tsvector with GIN indexes and highlighted snippets, backed by row-level security across conversations, messages, attachments and usage.",
    "Hardened the app with double-submit CSRF validation, scrypt-hashed share-link passwords, exponential backoff with streamed retry events on provider 503s, and idempotent SQL migrations.",
  ],
};

const projects = [
  {
    title: "CollabBros — Real-Time Collaborative Code Editor",
    link: "https://collabbros.vercel.app",
    summary:
      "Browser-based collaborative editor with room-based sessions, live presence and multi-cursor tracking.",
    tech: [
      "React",
      "TypeScript",
      "Firebase Realtime DB",
      "Monaco Editor",
      "Redux Toolkit",
      "Sentry",
      "Vercel",
    ],
    points: [
      "Built room-based sessions with shareable links and room codes, live user-presence indicators and multi-cursor position tracking.",
      "Implemented conflict-resolution logic for concurrent multi-user edits, including offline support with sync-on-reconnect.",
      "Added multi-language support (JavaScript, CSS, Python, HTML, Markdown) with debounced Markdown preview and virtualized rendering.",
    ],
  },
  {
    title: "BSSP Admin Panel — Solar Operations Platform",
    summary:
      "Multi-role operations panel for solar installations with a quotation engine and project tracking.",
    tech: [
      "React",
      "TypeScript",
      "Redux",
      "Node.js",
      "Express",
      "Microsoft SQL Server",
    ],
    points: [
      "Built a multi-role panel (Admin, Branch Manager, Agent) with permission middleware and role-based routing.",
      "Developed a quotation engine for residential and commercial installations with server-side PDF generation and cloud document storage.",
      "Implemented a wizard-based multi-step form flow with per-step validation and real-time project status updates.",
    ],
  },
  {
    title: "RGAV Ayurveda — E-Commerce Platform",
    link: "https://rgav.in",
    summary:
      "Full-stack Ayurvedic products storefront with cart, wishlist, reviews and secure checkout.",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Redux",
      "Tailwind CSS",
      "Stripe",
      "JWT",
    ],
    points: [
      "Built cart and wishlist CRUD, buy-now checkout, a product review system and advanced filtering by price, category and popularity.",
      "Implemented JWT authentication in HTTP-only cookies with Stripe payments validated server-side.",
      "Resolved carousel performance issues with a windowing technique and optimized the filter engine for large catalogues.",
    ],
  },
  {
    title: "BSRE & BSIT Solar — Corporate Websites",
    link: "https://bsre.in",
    summary:
      "Responsive corporate sites with animated landing pages, SEO and interactive branch mapping.",
    tech: [
      "React",
      "TypeScript",
      "Material UI",
      "Tailwind CSS",
      "Leaflet.js",
      "Vercel",
    ],
    points: [
      "Delivered animated landing pages, product showcases, image galleries with lightbox, validated contact forms, SEO metadata and structured data.",
      "Integrated Leaflet.js interactive branch mapping with lazy loading and asset optimization for image-heavy pages.",
    ],
  },
];

const education = [
  {
    degree: "M.Sc. Information Technology",
    institution: "ISTAR College, Anand, Gujarat",
    period: "May 2021 – April 2023",
  },
  {
    degree: "B.Sc. Information Technology",
    institution: "N.V. Patel Science College, Anand, Gujarat",
    period: "Jun 2018 – April 2021",
  },
];

const certifications = [
  {
    title: "HTML, CSS, and JavaScript for Web Developers",
    issuer: "Johns Hopkins University",
    date: "Oct 2025",
  },
  {
    title: "Introduction to Web Development",
    issuer: "University of California, Davis",
    date: "Aug 2022",
  },
  {
    title: "Interactivity with JavaScript",
    issuer: "University of Michigan",
    date: "Aug 2022",
  },
];

/* ------------------------------------------------------------------ */
/*  SMALL BUILDING BLOCKS                                             */
/* ------------------------------------------------------------------ */

const Reveal = ({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const LinkOrDiv = ({
  href,
  className,
  children,
}: {
  href?: string;
  className: string;
  children: ReactNode;
}) =>
  href ? (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <div className={className}>{children}</div>
  );

const Section = ({
  id,
  index,
  title,
  kicker,
  children,
}: {
  id: string;
  index: string;
  title: string;
  kicker?: string;
  children: ReactNode;
}) => (
  <section
    id={id}
    className="scroll-mt-28 border-t border-primary/10 py-16 sm:py-20"
  >
    <Reveal>
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <span className="font-mono text-[11px] tracking-[0.3em] text-primary/40">
            {index}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
        </div>
        {kicker && (
          <span className="hidden pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40 sm:block">
            {kicker}
          </span>
        )}
      </div>
    </Reveal>
    {children}
  </section>
);

/* ------------------------------------------------------------------ */
/*  PAGE                                                              */
/* ------------------------------------------------------------------ */

const Resume = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [active, setActive] = useState("skills");
  const [showTop, setShowTop] = useState(false);

  /* active section tracking for the side rail */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  /* back-to-top visibility */
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = profile.resumeFile;
    link.download = profile.resumeFile.split("/").pop() || "resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-primary">
      {/* scroll progress */}
      <motion.div
        className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-primary"
        style={{ scaleX }}
      />

      {/* side rail (xl+) */}
      <nav className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
        <ul className="flex flex-col gap-5">
          {NAV.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className="group flex items-center gap-3">
                <span
                  className={`h-px transition-all duration-300 ${
                    active === id
                      ? "w-8 bg-primary"
                      : "w-4 bg-primary/30 group-hover:w-6 group-hover:bg-primary/60"
                  }`}
                />
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                    active === id
                      ? "text-primary"
                      : "text-primary/40 group-hover:text-primary/70"
                  }`}
                >
                  {label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="mx-auto w-full max-w-4xl px-5 pb-16 sm:px-8 2xl:max-w-5xl">
        {/* ---------------- HERO ---------------- */}
        <header className="relative pb-4 pt-28 sm:pt-32">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[34rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[110px]"
          />

          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-primary/80">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              Open to opportunities
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
              Adarsh <span className="text-primary/50">Patel</span>
            </h1>

            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-primary/60 sm:text-xs">
              {profile.role} · {profile.stack}
            </p>

            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-primary/75 sm:text-base">
              {profile.summary}
            </p>

            {/* contacts */}
            <div className="mt-8 flex flex-wrap gap-2">
              {contacts.map(({ icon: Icon, label, href }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/50 px-3 py-1.5 text-xs text-primary/80 transition-colors hover:border-primary/40 hover:bg-primary/10"
                  >
                    <Icon className="text-sm" />
                    {label}
                  </a>
                ) : (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/50 px-3 py-1.5 text-xs text-primary/80"
                  >
                    <Icon className="text-sm" />
                    {label}
                  </span>
                ),
              )}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                onClick={handleDownload}
                className="cursor-pointer gap-2"
              >
                <FiDownloadCloud className="text-lg" />
                Download Resume
              </Button>
              <Link to="/projects">
                <Button
                  size="lg"
                  variant="outline"
                  className="cursor-pointer gap-2"
                >
                  View All Projects
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* stats */}
            <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-primary/10 bg-primary/10 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-background px-5 py-6">
                  <div className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-primary/50">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </header>

        {/* ---------------- SKILLS ---------------- */}
        <Section id="skills" index="01" title="Technical Skills" kicker="Stack">
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group, i) => (
              <Reveal
                key={group.label}
                delay={i * 0.06}
                className={group.wide ? "sm:col-span-2" : ""}
              >
                <div className="h-full rounded-2xl border border-primary/10 bg-card/50 p-6 transition-colors hover:border-primary/30">
                  <div className="flex items-center justify-between">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary/70">
                      {group.label}
                    </h3>
                    <span className="font-mono text-[10px] text-primary/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-primary/10 bg-primary/5 px-2.5 py-1 text-xs text-primary/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---------------- EXPERIENCE ---------------- */}
        <Section
          id="experience"
          index="02"
          title="Work Experience"
          kicker="Production"
        >
          <div className="relative">
            <div className="absolute bottom-0 left-[7px] top-3 w-px bg-gradient-to-b from-primary/40 via-primary/15 to-transparent" />

            {experiences.map((exp, i) => (
              <Reveal key={i} className="relative pl-10">
                <span className="absolute left-0 top-2 flex h-[15px] w-[15px] items-center justify-center rounded-full bg-background">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                </span>

                <div className="rounded-2xl border border-primary/10 bg-card/50 p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-bold tracking-tight">
                      {exp.position}
                    </h3>
                    <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary/70">
                      {exp.duration}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-primary/60">
                    {exp.company} · {exp.location}
                  </p>

                  <ul className="mt-5 space-y-3">
                    {exp.points.map((point, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-sm leading-relaxed text-primary/80"
                      >
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-primary/50" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---------------- PROJECTS ---------------- */}
        <Section
          id="projects"
          index="03"
          title="Selected Projects"
          kicker="Builds"
        >
          {/* featured */}
          <Reveal>
            <article className="relative overflow-hidden rounded-3xl border border-primary/15 bg-card/50">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
              />
              <div className="relative p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-primary px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-background">
                    Featured
                  </span>
                  <span className="rounded-full border border-primary/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-primary/60">
                    {featuredProject.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
                  {featuredProject.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary/70">
                  {featuredProject.summary}
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {featuredProject.points.map((p, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm leading-relaxed text-primary/80"
                    >
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-primary/50" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {featuredProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-primary/10 bg-primary/5 px-2.5 py-1 font-mono text-[11px] text-primary/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={featuredProject.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-primary transition-all hover:gap-3"
                >
                  Visit live app <FiArrowUpRight />
                </a>
              </div>
            </article>
          </Reveal>

          {/* other projects */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07}>
                <LinkOrDiv
                  href={p.link}
                  className="group flex h-full flex-col rounded-2xl border border-primary/10 bg-card/50 p-6 transition-all hover:-translate-y-1 hover:border-primary/30"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-bold leading-snug tracking-tight">
                      {p.title}
                    </h3>
                    <FiArrowUpRight className="mt-1 shrink-0 text-primary/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>

                  <p className="mt-2 text-sm text-primary/70">{p.summary}</p>

                  <ul className="mt-4 space-y-2">
                    {p.points.map((point, j) => (
                      <li
                        key={j}
                        className="flex gap-2.5 text-sm leading-relaxed text-primary/75"
                      >
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-primary/50" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-primary/10 bg-primary/5 px-2 py-0.5 font-mono text-[11px] text-primary/65"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </LinkOrDiv>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link to="/projects">
              <Button size="lg" className="cursor-pointer gap-2">
                Explore All Projects
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Section>

        {/* ---------------- EDUCATION + CERTIFICATIONS ---------------- */}
        <Section
          id="education"
          index="04"
          title="Education & Certifications"
          kicker="Foundation"
        >
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-primary/50">
                Education
              </h3>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <Reveal key={edu.degree} delay={i * 0.08}>
                    <div className="rounded-2xl border border-primary/10 bg-card/50 p-5 transition-colors hover:border-primary/30">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-bold tracking-tight">
                          {edu.degree}
                        </h4>
                        <span className="font-mono text-[10px] text-primary/40">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-primary/60">
                        {edu.institution}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-primary/50">
                Certifications
              </h3>
              <div className="space-y-3">
                {certifications.map((c, i) => (
                  <Reveal key={c.title} delay={i * 0.08}>
                    <div className="flex items-start justify-between gap-4 rounded-xl border border-primary/10 bg-card/40 px-4 py-3.5 transition-colors hover:border-primary/30">
                      <div>
                        <p className="text-sm font-medium leading-snug">
                          {c.title}
                        </p>
                        <p className="mt-0.5 text-xs text-primary/55">
                          {c.issuer}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-primary/40">
                        {c.date}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* ---------------- FOOTER ---------------- */}
        <footer className="border-t border-primary/10 pt-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xl font-bold tracking-tight">
                Let&apos;s build something.
              </p>
              <p className="mt-1 text-sm text-primary/60">
                Open to full-stack &amp; AI engineering roles.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/50 px-3 py-1.5 text-xs text-primary/80 transition-colors hover:border-primary/40 hover:bg-primary/10"
              >
                <FiMail className="text-sm" /> Email
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/50 px-3 py-1.5 text-xs text-primary/80 transition-colors hover:border-primary/40 hover:bg-primary/10"
              >
                <FiGithub className="text-sm" /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/50 px-3 py-1.5 text-xs text-primary/80 transition-colors hover:border-primary/40 hover:bg-primary/10"
              >
                <FiLinkedin className="text-sm" /> LinkedIn
              </a>
            </div>
          </div>

          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.2em] text-primary/30">
            © {new Date().getFullYear()} Adarsh Patel
          </p>
        </footer>
      </main>

      {/* ---------------- FLOATING ACTIONS ---------------- */}
      <div className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {showTop && (
            <motion.button
              key="top"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-primary/20 bg-background/80 text-primary shadow-lg backdrop-blur transition-colors hover:bg-primary/10"
            >
              <FiArrowUp />
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          onClick={handleDownload}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 120 }}
          className="group flex cursor-pointer items-center gap-2 rounded-full border border-primary/25 bg-background/80 px-4 py-3 text-sm font-medium text-primary shadow-lg backdrop-blur transition-colors hover:bg-primary/10"
        >
          <FiDownloadCloud className="text-lg" />
          <span className="hidden sm:inline">Download Resume</span>
        </motion.button>
      </div>
    </div>
  );
};

export default Resume;
