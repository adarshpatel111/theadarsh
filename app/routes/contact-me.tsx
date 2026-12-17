// routes/contact.tsx
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useFetcher } from "react-router";
import { toast } from "sonner";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiCopy,
  FiCheck,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiGlobe,
  FiLoader,
} from "react-icons/fi";
import { sendEmail } from "~/utils/email";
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

export async function action({ request }: Route.ActionArgs) {
  const body = await request.formData();
  const name = String(body.get("name") ?? "").trim();
  const email = String(body.get("email") ?? "").trim();
  const subject = String(body.get("subject") ?? "").trim();
  const message = String(body.get("message") ?? "").trim();

  // Server-side validation
  if (!name || !email || !subject || !message) {
    return { ok: false as const, error: "All fields are required." };
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return { ok: false as const, error: "Please provide a valid email." };
  }

  try {
    const result = await sendEmail({
      formData: { name, email, subject, message },
    });
    console.log("[contact] email sent via", result.provider, "id:", result.id);
    return {
      ok: true as const,
      message: `Thanks, ${name}. Your message is on its way.`,
    };
  } catch (err) {
    console.error("[contact] sendEmail failed:", err);
    return {
      ok: false as const,
      error:
        err instanceof Error
          ? `Could not send: ${err.message}`
          : "Could not send. Please email me directly.",
    };
  }
}

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */

const channels = [
  {
    icon: FiMail,
    label: "Email",
    value: "a.patel3348@gmail.com",
    href: "mailto:a.patel3348@gmail.com",
    copyable: true,
  },
  {
    icon: FiPhone,
    label: "Phone",
    value: "+91 7874319847",
    href: "tel:+917874319847",
    copyable: true,
  },
  {
    icon: FiMapPin,
    label: "Location",
    value: "Vadodara, Gujarat",
    copyable: false,
  },
  {
    icon: FiGithub,
    label: "GitHub",
    value: "adarshpatel111",
    href: "https://github.com/adarshpatel111",
    copyable: false,
  },
  {
    icon: FiLinkedin,
    label: "LinkedIn",
    value: "adarsh-patel",
    href: "https://linkedin.com/in/adarsh-patel-5b219a376",
    copyable: false,
  },
  {
    icon: FiGlobe,
    label: "Portfolio",
    value: "theadarsh.vercel.app",
    href: "https://theadarsh.vercel.app",
    copyable: false,
  },
];

/* ------------------------------------------------------------------ */
/*  Small pieces                                                      */
/* ------------------------------------------------------------------ */

const Field = ({
  index,
  label,
  counter,
  children,
}: {
  index: string;
  label: string;
  counter?: string;
  children: React.ReactNode;
}) => (
  <div className="group">
    <div className="mb-2 flex items-baseline justify-between">
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-[10px] tracking-[0.25em] text-primary/30">
          {index}
        </span>
        <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/60">
          {label}
        </label>
      </div>
      {counter && (
        <span className="font-mono text-[10px] text-primary/30">{counter}</span>
      )}
    </div>
    {children}
  </div>
);

const inputClasses =
  "w-full border-0 border-b border-primary/15 bg-transparent px-0 py-3 text-base text-primary outline-none transition-colors duration-200 placeholder:text-primary/25 focus:border-primary";

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */

export default function ContactPage() {
  const fetcher = useFetcher<typeof action>();
  const formRef = useRef<HTMLFormElement>(null);

  const [copied, setCopied] = useState<string | null>(null);
  const [messageLen, setMessageLen] = useState(0);
  const [now, setNow] = useState(() => new Date());

  /* live clock in IST */
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  /* handle submission result once */
  useEffect(() => {
    if (fetcher.state === "idle" && fetcher.data) {
      if (fetcher.data.ok) {
        toast.success(fetcher.data.message);
        formRef.current?.reset();
        setMessageLen(0);
      } else if ("error" in fetcher.data && fetcher.data.error) {
        toast.error(fetcher.data.error);
      }
    }
  }, [fetcher.state, fetcher.data]);

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      toast.error("Could not copy to clipboard");
    }
  };

  const isSubmitting = fetcher.state === "submitting";
  const isSent = fetcher.state === "idle" && fetcher.data?.ok === true;

  const istTime = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  });

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-primary">
      <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
        {/* hero */}
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 left-1/3 h-64 w-[30rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[110px]"
          />

          <span className="relative font-mono text-[11px] tracking-[0.3em] text-primary/40">
            05 — Contact
          </span>

          <h1 className="relative mt-3 text-5xl font-bold tracking-tight sm:text-6xl">
            Let&apos;s build something.
          </h1>

          <p className="relative mt-4 max-w-2xl text-sm leading-relaxed text-primary/70 sm:text-base">
            Available for full-stack and AI engineering roles, freelance work
            and collaborations. Drop a line — I reply to every serious message.
          </p>

          {/* status chips */}
          <div className="relative mt-8 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs text-primary/80">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              Open to work
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/40 px-3 py-1.5 text-xs text-primary/70">
              ~24h reply on weekdays
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/40 px-3 py-1.5 font-mono text-[11px] text-primary/70">
              Vadodara · {istTime} IST
            </span>
          </div>
        </motion.header>

        {/* body */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          {/* LEFT — channels + system status */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-10"
          >
            {/* channels */}
            <div>
              <div className="mb-6 flex items-baseline gap-3 border-t border-primary/10 pt-8">
                <span className="font-mono text-[10px] tracking-[0.25em] text-primary/35">
                  01
                </span>
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                  Direct channels
                </h2>
              </div>

              <ul className="space-y-1">
                {channels.map((ch) => {
                  const Icon = ch.icon;
                  const isCopied = copied === ch.label;
                  const Wrapper = ch.href ? "a" : "div";

                  return (
                    <li key={ch.label}>
                      <Wrapper
                        {...(ch.href
                          ? {
                              href: ch.href,
                              target: ch.href.startsWith("http")
                                ? "_blank"
                                : undefined,
                              rel: "noreferrer",
                            }
                          : {})}
                        className="group flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-primary/5"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-card/40 text-primary/70 transition-colors group-hover:border-primary/30 group-hover:text-primary">
                          <Icon className="h-4 w-4" />
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
                            {ch.label}
                          </div>
                          <div className="mt-0.5 truncate text-sm text-primary/85">
                            {ch.value}
                          </div>
                        </div>

                        {ch.copyable ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              copy(ch.value, ch.label);
                            }}
                            aria-label={`Copy ${ch.label}`}
                            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-primary/40 opacity-0 transition-all hover:bg-primary/10 hover:text-primary group-hover:opacity-100"
                          >
                            {isCopied ? (
                              <FiCheck className="h-3.5 w-3.5 text-emerald-500" />
                            ) : (
                              <FiCopy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        ) : ch.href ? (
                          <FiArrowUpRight className="h-4 w-4 shrink-0 text-primary/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                        ) : null}
                      </Wrapper>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* system status */}
            <div className="rounded-2xl border border-primary/10 bg-card/40 p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/40">
                  System status
                </span>
                <span className="font-mono text-[10px] text-primary/30">
                  v.{new Date().getFullYear()}
                </span>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-primary/55">Availability</dt>
                  <dd className="flex items-center gap-2 text-primary/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Available
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-primary/55">Local time</dt>
                  <dd className="font-mono text-[13px] text-primary/85">
                    {istTime} IST
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-primary/55">Timezone</dt>
                  <dd className="font-mono text-[13px] text-primary/85">
                    UTC+5:30
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-primary/55">Reply time</dt>
                  <dd className="text-primary/85">~24 hours</dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-primary/10 pt-5">
                <p className="text-xs leading-relaxed text-primary/55">
                  Prefer email for detailed briefs. For quick questions, phone
                  works best.
                </p>
              </div>
            </div>
          </motion.aside>

          {/* RIGHT — composer */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <div className="mb-6 flex items-baseline gap-3 border-t border-primary/10 pt-8">
              <span className="font-mono text-[10px] tracking-[0.25em] text-primary/35">
                02
              </span>
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                Compose a message
              </h2>
            </div>

            <fetcher.Form ref={formRef} method="post" className="space-y-7">
              <Field index="01" label="Name">
                <input
                  name="name"
                  required
                  placeholder="Your name"
                  className={inputClasses}
                  autoComplete="name"
                />
              </Field>

              <Field index="02" label="Email">
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className={inputClasses}
                  autoComplete="email"
                />
              </Field>

              <Field index="03" label="Subject">
                <input
                  name="subject"
                  required
                  placeholder="What's this about?"
                  className={inputClasses}
                />
              </Field>

              <Field
                index="04"
                label="Message"
                counter={`${messageLen} / 1000`}
              >
                <textarea
                  name="message"
                  required
                  rows={5}
                  maxLength={1000}
                  placeholder="Tell me about your project, role or idea…"
                  className={`${inputClasses} resize-none`}
                  onChange={(e) => setMessageLen(e.target.value.length)}
                />
              </Field>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-primary/50">
                  Your details are used only to reply to this message.
                </p>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {isSubmitting ? (
                      <motion.span
                        key="sending"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="inline-flex items-center gap-2"
                      >
                        <FiLoader className="h-4 w-4 animate-spin" />
                        Sending…
                      </motion.span>
                    ) : isSent ? (
                      <motion.span
                        key="sent"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="inline-flex items-center gap-2"
                      >
                        <FiCheck className="h-4 w-4" />
                        Sent
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="inline-flex items-center gap-2"
                      >
                        Send message
                        <FiArrowUpRight className="h-4 w-4" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </fetcher.Form>
          </motion.section>
        </div>

        {/* footer */}
        <div className="mt-20 border-t border-primary/10 pt-10 text-center">
          <p className="text-sm text-primary/60">
            Or just say hi on{" "}
            <a
              href="https://linkedin.com/in/adarsh-patel-5b219a376"
              target="_blank"
              rel="noreferrer"
              className="text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
            >
              LinkedIn
            </a>{" "}
            — sometimes that&apos;s faster.
          </p>
        </div>
      </main>
    </div>
  );
}
