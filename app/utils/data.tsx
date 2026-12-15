// ~/utils/data.tsx
// NOTE: rename from data.ts → data.tsx (it renders JSX for icons/patterns)
import { Code, Layers, Palette, Server, Terminal } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Deterministic pattern generators (no Math.random → SSR-safe)      */
/* ------------------------------------------------------------------ */

const seededRandom = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
};

const WaveStack = ({ color }: { color: string }) => (
  <div className="h-32 w-32 overflow-hidden">
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {[50, 60, 70, 80, 90].map((y) => (
        <path
          key={y}
          d={`M0,${y} Q25,${y - 20} 50,${y} T100,${y} T150,${y}`}
          fill="none"
          stroke={color}
          strokeWidth="1"
        />
      ))}
    </svg>
  </div>
);

const PurpleWaves = () => <WaveStack color="#9333ea" />;
const BlueWaves = () => <WaveStack color="#0ea5e9" />;

const RedStrokes = () => {
  const rand = seededRandom(7);
  const lines = Array.from({ length: 26 }).map(() => ({
    x1: 40 + rand() * 40,
    y1: 40 + rand() * 40,
    x2: 45 + rand() * 40,
    y2: 45 + rand() * 40,
  }));
  return (
    <div className="h-32 w-32 overflow-hidden">
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        {lines.map((l, i) => (
          <line
            key={i}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            stroke="#ef4444"
            strokeWidth="1.5"
          />
        ))}
      </svg>
    </div>
  );
};

const YellowChevrons = () => (
  <div className="h-32 w-32 overflow-hidden">
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {[
        "M20,80 L40,60 L60,80",
        "M15,85 L40,65 L65,85",
        "M10,90 L40,70 L70,90",
        "M5,95 L40,75 L75,95",
      ].map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#eab308" strokeWidth="2" />
      ))}
    </svg>
  </div>
);

const GreenDots = () => (
  <div className="h-32 w-32 overflow-hidden">
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {Array.from({ length: 10 }).map((_, row) =>
        Array.from({ length: 10 }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={50 + col * 5}
            cy={50 + row * 5}
            r="1.5"
            fill="#10b981"
          />
        )),
      )}
    </svg>
  </div>
);

const YellowLines = () => (
  <div className="h-32 w-32 overflow-hidden">
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={i}
          x1={20 + i * 5}
          y1={50 - i * 5}
          x2={80 + i * 5}
          y2={90 - i * 5}
          stroke="#eab308"
          strokeWidth="2"
        />
      ))}
    </svg>
  </div>
);

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */

export const projectsData = [
  {
    id: "7",
    featured: true,
    icon: <Terminal className="h-6 w-6 text-white" />,
    iconBg: "bg-emerald-500",
    date: "2026",
    category: "AI Platform",
    title: "Vidura AI",
    description:
      "Multi-provider AI chat workspace with BYOK support, streaming responses, and a technical operator console UX.",
    overview: [
      "Built a provider-agnostic AI chat workspace supporting OpenAI, Anthropic, Google Gemini, and custom OpenAI-compatible endpoints",
      "Implemented BYOK (Bring Your Own Key) architecture with AES-256-GCM server-side encryption",
      "Designed a technical operator console UI with real-time streaming, reasoning traces, and code-first rendering",
      "Added persistence for conversations, messages, attachments, and usage analytics with row-level security",
    ],
    features: [
      "Multi-provider model picker (OpenAI, Anthropic, Gemini, DeepSeek, Groq, Mistral, xAI, OpenRouter)",
      "Streaming responses with Server-Sent Events (SSE) and normalized event protocol",
      "Regenerate assistant replies and edit user messages with history truncation",
      "Full-text search across all messages with highlighted snippets",
      "Per-conversation custom instructions merged with global profile prompt",
      "Temperature and max-tokens controls per session",
      "Image attachments with inline preview and lightbox",
      "Per-chip retry for failed uploads",
      "Public share links with password protection and revocation",
      "Copy as Markdown, export as JSON, export as PDF",
      "Pin, archive, rename, and delete conversations",
      "Auto-titled conversations using heuristics",
      "Global toast notifications and toast-driven feedback",
      "Dark / light / system theme with no-flash pre-paint script",
      "Email verification banner with resend flow",
      "Change email flow with pending-verification state",
      "Responsive mobile layout with safe-area and visual-viewport awareness",
      "Reasoning trace viewer for thinking models",
      "Token usage tracking and monthly message limits",
      "Grouped sidebar by Pinned / Today / Yesterday / Previous 7 days",
    ],
    technicalDetails: [
      "Framework: Next.js 15 (App Router) with React 19",
      "Language: TypeScript 5.6 (strict mode throughout)",
      "Styling: Tailwind CSS v4 with design tokens via @theme",
      "Backend: Next.js Route Handlers on the Edge/Node runtime",
      "Database: Supabase Postgres with row-level security policies",
      "Storage: Supabase Storage (attachments + avatars buckets, owner-scoped)",
      "Auth: Supabase Auth with email verification and password reset",
      "AI Gateway: normalized provider abstraction with per-vendor adapters",
      "Streaming: Server-Sent Events (SSE) with progressive token delivery",
      "Encryption: AES-256-GCM for BYOK keys, scrypt for share passwords",
      "Search: Postgres tsvector with GIN indexes on message content",
      "CSRF: double-submit cookie pattern with server-side validation",
      "Animations: motion/react with reduced-motion support",
      "Retry logic: exponential backoff on transient 503 responses",
    ],
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Supabase",
      "PostgreSQL",
      "OpenAI API",
      "Anthropic API",
      "Google Gemini API",
      "Server-Sent Events",
      "Motion",
      "Zod",
    ],
    liveUrl: "https://ai-vidura.vercel.app/",
    pattern: <YellowLines />,
    challenges: [
      "Normalizing wildly different provider protocols into one client contract",
      "Streaming where abort must persist partial content and usage exactly once",
      "Preventing the composer from being covered by the mobile keyboard on iOS Safari",
      "Modals, dropdowns, and portals fighting with each other's z-index",
      "Keeping BYOK API keys secure end-to-end with zero browser exposure",
      "Rate limits and 503s from providers degrading the UX silently",
      "Supabase schema evolution across migrations without breaking older sessions",
    ],
    solutions: [
      "Built a provider gateway that reduces every upstream into a single normalized ProviderChunk shape, re-emitted as one SSE protocol",
      "Used a persisted flag + abort listener + transform stream flush/cancel to save partial content exactly once",
      "Tracked window.visualViewport and shifted the composer by the keyboard inset via a CSS custom property",
      "Rendered dropdowns into document.body via portals with fixed positioning from trigger bounding rects",
      "Encrypted every BYOK key server-side with AES-256-GCM; decryption only inside the resolveProvider step",
      "Added exponential backoff on 503s and surfaced retry attempts as streamed events + toasts",
      "Wrote idempotent SQL migrations with hasCode fallbacks and column-existence checks",
    ],
    screenshots: [
      "/vidura-home.png",
      "/vidura-chat.png",
      "/vidura-settings.png",
      "/vidura-models.png",
    ],
  },
  {
    id: "6",
    icon: <Layers className="h-6 w-6 text-white" />,
    iconBg: "bg-yellow-500",
    date: "Nov 2024",
    category: "Full Stack",
    title: "CollabBros",
    description:
      "Real-time collaborative text editor with multiple language support, presence and conflict resolution.",
    overview: [
      "Developed a real-time collaborative editor for developers and creators to work together",
      "Implemented seamless synchronization of edits across all connected users",
      "Supported multiple programming languages and Markdown with live preview",
      "Designed a room-based collaboration system with unique links and codes",
    ],
    features: [
      "Live collaborative editing with instant updates",
      "Room creation with unique shareable links and room codes",
      "Support for JavaScript, CSS, Python, HTML and Markdown",
      "Markdown preview tab for rendered content",
      "Theme customization (Dracula, Material, Eclipse)",
      "Real-time cursor position and edit indicators",
      "User presence indicators showing active collaborators",
      "Responsive design across all devices",
      "No installation required — works in browser",
      "Offline support with sync-on-reconnect",
    ],
    technicalDetails: [
      "Frontend: React with TypeScript",
      "Real-time sync: Firebase Realtime Database",
      "Editor: Monaco Editor (VS Code engine)",
      "Markdown processing: Marked.js",
      "State management: Redux Toolkit",
      "Theming: CSS variables with theme switching",
      "Deployment: Vercel with CI/CD pipeline",
      "Performance: debounced updates and virtualized rendering",
      "Error handling: Sentry integration",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Firebase",
      "Redux Toolkit",
      "Monaco Editor",
      "Sentry",
    ],
    liveUrl: "https://collabbros.vercel.app",
    pattern: <YellowLines />,
    challenges: [
      "Implementing real-time synchronization without lag",
      "Handling concurrent edits from multiple users",
      "Maintaining editor performance with many participants",
      "Creating a reliable Markdown preview system",
      "Ensuring data consistency across clients",
    ],
    solutions: [
      "Used Firebase Realtime Database for low-latency updates",
      "Implemented conflict-resolution logic for concurrent edits",
      "Optimized editor rendering with virtualized components",
      "Created debounced preview generation for Markdown",
      "Added offline support with sync-on-reconnect",
    ],
    screenshots: ["/collabbros1.png", "/collabbros2.png", "/collabbros3.png"],
  },
  {
    id: "4",
    icon: <Layers className="h-6 w-6 text-white" />,
    iconBg: "bg-amber-500",
    date: "Nov 2023",
    category: "Full Stack",
    title: "BSSP Admin Panel",
    description:
      "Solar operations admin panel with role-based access, quotation engine and project tracking.",
    overview: [
      "Developed a comprehensive admin panel with role-based access",
      "Created a quotation system for residential and commercial solar installations",
      "Implemented project tracking with phased updates",
      "Built a secure document handling system",
    ],
    features: [
      "Role-based access control (Admin, Branch Manager, Agent)",
      "Quotation system for Residential / Commercial projects",
      "Form validation and calculation engine",
      "Server-side PDF generation and cloud storage",
      "Consumer onboarding workflow",
      "Project initiation process",
      "Phase-based project tracking",
      "Real-time status updates",
      "Secure document handling",
    ],
    technicalDetails: [
      "Frontend: React with TypeScript",
      "Backend: Node.js with Express",
      "Database: Microsoft SQL Server",
      "PDF generation library",
      "Cloud storage integration",
      "Permission middleware and role-based routing",
      "Multi-step wizard components with per-step validation",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Redux",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "SQL Server",
    ],
    liveUrl: "",
    pattern: <YellowChevrons />,
    challenges: [
      "Complex role-based permissions",
      "PDF generation and handling",
      "Multi-step form workflows",
    ],
    solutions: [
      "Implemented permission middleware and role-based routing",
      "Used PDF libraries with server-side generation and cloud storage",
      "Created a wizard component with per-step validation",
    ],
    screenshots: ["/bssp1.png", "/bssp2.png", "/bssp3.png", "/bssp4.png"],
  },
  {
    id: "1",
    icon: <Code className="h-6 w-6 text-white" />,
    iconBg: "bg-purple-600",
    date: "June 2023",
    category: "Web Development",
    title: "RGAV Ayurveda",
    description:
      "Full-stack e-commerce platform for Ayurvedic products with secure checkout and advanced filtering.",
    overview: [
      "Developed a feature-rich e-commerce website for RGAV Ayurveda, providing an engaging and secure shopping experience",
      "Implemented pages and functionalities based on requirements from the CEO and Ayurveda team",
      "Created infinite carousels for featured products and dedicated sections for latest / popular items",
      "Built comprehensive About Us and Contact Us pages with form functionality",
    ],
    features: [
      "Infinite carousel showcasing featured products and promotions",
      "Product carousels for latest and popular items",
      "Why Choose RGAV section highlighting company values",
      "Detailed About Us page with company history",
      "Contact form with backend integration",
      "Full product listings with interactive cards",
      "Add to Cart with CRUD operations",
      "Wishlist functionality with favorites management",
      "Buy Now option for instant checkout",
      "Advanced filtering by price, category and popularity",
      "Product details page with review system",
      "Secure authentication with token management",
      "Stripe payment integration with server-side validation",
    ],
    technicalDetails: [
      "Frontend: React with TypeScript",
      "Backend: Node.js with Express",
      "Database: MongoDB",
      "State Management: Redux",
      "Authentication: JWT with HTTP-only cookies",
      "Hosting: Vercel with custom domain",
      "Responsive design for all devices",
    ],
    technologies: [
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
    liveUrl: "https://rgav.in",
    pattern: <PurpleWaves />,
    challenges: [
      "Implementing a smooth infinite carousel without performance issues",
      "Managing a complex product filtering system",
      "Securing payment integration",
    ],
    solutions: [
      "Used a windowing technique for carousel items",
      "Created optimized filter algorithms",
      "Implemented Stripe with server-side validation",
    ],
    screenshots: ["/rgav1.png", "/rgav-admin1.png"],
  },
  {
    id: "2",
    icon: <Palette className="h-6 w-6 text-white" />,
    iconBg: "bg-blue-500",
    date: "July 2023",
    category: "Web Development",
    title: "BSRE",
    description:
      "Corporate website with animated landing page, SEO and interactive branch mapping.",
    overview: [
      "Developed and deployed the company's website on Vercel with a custom domain",
      "Implemented fast loading and reliable uptime through Vercel hosting",
      "Created a seamless deployment process for future updates",
      "Designed scalable architecture for growing needs",
    ],
    features: [
      "Animated landing page with engaging visuals",
      "About Us section with company story and values",
      "Product showcase with detailed cards",
      "Branch locator with interactive map",
      "Image gallery with lightbox effect",
      "Contact form with validation",
      "Featured content carousel",
      "Fully responsive design",
      "SEO optimization and structured data",
      "Performance optimization and lazy loading",
      "Analytics integration",
    ],
    technicalDetails: [
      "Built with React and TypeScript",
      "Animation libraries for smooth effects",
      "Leaflet.js integration for branch locations",
      "Lightbox implementation for gallery",
      "Form handling with backend validation",
      "Responsive breakpoints for all devices",
      "Metadata and alt tags for SEO",
      "Image optimization techniques",
      "Google Analytics integration",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Material UI",
      "Tailwind CSS",
      "Leaflet.js",
      "Vercel",
    ],
    liveUrl: "https://bsre.in",
    pattern: <BlueWaves />,
    challenges: [
      "Creating performant animations",
      "Implementing complex map interactions",
      "Optimizing image-heavy content",
    ],
    solutions: [
      "Used CSS transforms for smooth animations",
      "Integrated Leaflet.js for interactive maps",
      "Implemented lazy loading for images",
    ],
    screenshots: ["/bsre1.png"],
  },
  {
    id: "3",
    icon: <Server className="h-6 w-6 text-white" />,
    iconBg: "bg-green-500",
    date: "Jul 2023",
    category: "Web Development",
    title: "BSIT Solar",
    description:
      "Website for a solar company with product showcase, services and brand storytelling.",
    overview: [
      "Developed a sleek and engaging website to establish a strong online presence",
      "Showcased brand identity through thoughtful design",
      "Hosted on Vercel with a custom domain for a professional presence",
      "Optimized user experience with responsive design",
    ],
    features: [
      "Animated landing page introducing the brand",
      "About Us section with company values",
      "Visual gallery of products and facilities",
      "Contact page with a user-friendly form",
      "Responsive design for all devices",
      "SEO optimization for visibility",
      "Fast loading performance",
      "Analytics tracking",
    ],
    technicalDetails: [
      "Built with React and TypeScript",
      "Animation libraries for engaging effects",
      "Form validation and submission handling",
      "Image optimization pipeline",
      "Metadata and structured data for SEO",
      "Performance monitoring setup",
      "Vercel deployment configuration",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Express",
      "Tailwind CSS",
      "Vercel",
    ],
    liveUrl: "https://bsit.co.in",
    pattern: <GreenDots />,
    challenges: [
      "Creating visual impact while maintaining performance",
      "Implementing complex animations",
      "Ensuring form reliability",
    ],
    solutions: [
      "Optimized asset delivery",
      "Used hardware-accelerated animations",
      "Implemented robust form validation",
    ],
    screenshots: ["/bsit1.png"],
  },
  {
    id: "5",
    icon: <Code className="h-6 w-6 text-white" />,
    iconBg: "bg-red-500",
    date: "Sep 2024",
    category: "Web Development",
    title: "BSCCL Banking",
    description:
      "Secure web application for cooperative bank account holders with OTP authentication.",
    overview: [
      "Developed a secure banking portal extending existing software",
      "Implemented mobile-number-based authentication",
      "Created a responsive interface for account management",
      "Ensured strict access control and security",
    ],
    features: [
      "Mobile number login with OTP verification",
      "Account details and transaction history",
      "Responsive design for all devices",
      "Conditional page access control",
      "Secure session management",
      "Automatic logout functionality",
      "Data encryption in transit",
    ],
    technicalDetails: [
      "Frontend: React with TypeScript",
      "Backend: Node.js with Express",
      "Database: Microsoft SQL Server",
      "Authentication: MSG91 for OTP",
      "Session handling with JWT",
      "Hardened HTTP security headers",
      "Role-based routing and responsive breakpoints",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Tailwind CSS", "MSG91"],
    liveUrl: "",
    pattern: <RedStrokes />,
    challenges: [
      "Secure authentication flow",
      "Financial data protection",
      "Session management",
    ],
    solutions: [
      "Implemented OTP with MSG91",
      "Used encryption for sensitive data",
      "Applied strict token expiration policies",
    ],
    screenshots: [],
  },
];

export type Project = (typeof projectsData)[number];