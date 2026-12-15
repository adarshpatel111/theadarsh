import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { Link } from "react-router";

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const columns = [
  {
    index: "01",
    title: "Navigate",
    items: [
      { title: "Resume", href: "/resume" },
      { title: "Projects", href: "/projects" },
      { title: "Contact", href: "/contact-me" },
    ],
  },
  {
    index: "02",
    title: "Channels",
    items: [
      { title: "Email", href: "mailto:a.patel3348@gmail.com" },
      { title: "GitHub", href: "https://github.com/adarshpatel111", external: true },
      {
        title: "LinkedIn",
        href: "https://www.linkedin.com/in/adarsh-patel-5b219a376/",
        external: true,
      },
      {
        title: "X",
        href: "https://x.com/AdarshPatel2211",
        external: true,
      },
    ],
  },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { once: false, amount: 0.3 });

  const [istTime, setIstTime] = useState("--:--");
  useEffect(() => {
    const tick = () =>
      setIstTime(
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

  const particles = useMemo(() => {
    const rand = seeded(42);
    return Array.from({ length: 12 }).map(() => ({
      size: rand() * 40 + 10,
      x: rand() * 100,
      y: rand() * 100,
      duration: rand() * 20 + 10,
      delay: rand() * 5,
    }));
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-primary/10 bg-background pt-20 pb-6"
    >
      {/* Floating background particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {particles.map((el, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary/[0.04]"
            style={{
              width: el.size,
              height: el.size,
              left: `${el.x}%`,
              top: `${el.y}%`,
            }}
            animate={{ y: [0, -20, 0], x: [0, 10, 0], scale: [1, 1.1, 1] }}
            transition={{
              repeat: Infinity,
              repeatType: "mirror",
              duration: el.duration,
              delay: el.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12"
        >
          {/* Brand column */}
          <motion.div variants={itemVariants} className="space-y-5 lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10">
                <motion.div
                  className="absolute inset-0 rounded-lg bg-primary/20"
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                    borderRadius: ["20%", "50%", "20%"],
                  }}
                  transition={{ duration: 8, repeat: Infinity, repeatType: "loop" }}
                />
                <motion.div
                  className="absolute inset-2 rounded-md bg-primary"
                  animate={{ rotate: [0, 180, 0], scale: [1, 0.8, 1] }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    repeatType: "loop",
                    delay: 0.5,
                  }}
                />
                <div className="gradient-text absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl">
                  A
                </div>
              </div>
              <div>
                <div className="gradient-text text-2xl font-semibold">
                  TheAdarsh
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
                  Colophon · v.{new Date().getFullYear()}
                </div>
              </div>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-primary/65">
              Full Stack Developer building production MERN and Next.js
              applications with an AI engineering focus. Have a project in
              mind? Let&apos;s talk.
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                { icon: Mail, href: "mailto:a.patel3348@gmail.com", label: "Email" },
                { icon: Github, href: "https://github.com/adarshpatel111", label: "GitHub" },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/adarsh-patel-5b219a376/",
                  label: "LinkedIn",
                },
                { icon: Twitter, href: "https://x.com/AdarshPatel2211", label: "X" },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/10 bg-card/40 text-primary/70 transition-colors hover:border-primary/30 hover:bg-primary/10 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Link columns */}
          {columns.map((col) => (
            <motion.div key={col.title} variants={itemVariants}>
              <div className="mb-5 flex items-baseline gap-2">
                <span className="font-mono text-[10px] tracking-[0.25em] text-primary/35">
                  {col.index}
                </span>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary/70">
                  {col.title}
                </h3>
              </div>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.href}>
                    {item.href.startsWith("/") ? (
                      <Link
                        to={item.href}
                        className="group inline-flex items-center gap-1.5 text-sm text-primary/65 transition-colors hover:text-primary"
                      >
                        {item.title}
                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-60" />
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1.5 text-sm text-primary/65 transition-colors hover:text-primary"
                      >
                        {item.title}
                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-60" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Status strip — terminal-style bottom bar */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-primary/45">
          <span className="inline-flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            Available · {istTime} IST
          </span>
          <span className="hidden sm:inline">Vadodara, Gujarat</span>
          <span>© {new Date().getFullYear()} Adarsh Patel</span>
        </div>
      </div>
    </footer>
  );
}