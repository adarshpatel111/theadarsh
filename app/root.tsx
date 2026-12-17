import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import { ThemeProvider } from "./components/theme-provider";
import Navbar from "./components/rootComponents/Navbar";
import { Footer } from "./components/rootComponents/Footer";
import { Toaster } from "./components/ui/sonner";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://theadarsh.vercel.app/#person",
      name: "Adarsh Patel",
      url: "https://theadarsh.vercel.app/",
      image: "https://theadarsh.vercel.app/og-image.png",
      mainEntityOfPage: "https://theadarsh.vercel.app/",
    },
    {
      "@type": "WebSite",
      "@id": "https://theadarsh.vercel.app/#website",
      name: "TheAdarsh",
      url: "https://theadarsh.vercel.app/",
      description: "Personal developer portfolio of Adarsh Patel.",
      publisher: {
        "@id": "https://theadarsh.vercel.app/#person",
      },
      inLanguage: "en",
    },
  ],
};

const jsonLd = JSON.stringify(structuredData).replace(/</g, "\\u003c");

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Google Search Console */}
        <meta
          name="google-site-verification"
          content="U0APrDoBEMEoh7yiVIazFE6L-RM7B2Td_B4noK_ns3I"
        />

        {/* Bing Webmaster Tools */}
        <meta name="msvalidate.01" content="9FB1CA1F5B38EE3263D9BA10445882E6" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content="The Adarsh | Developer Portfolio" />
        <meta
          property="og:description"
          content="Explore my projects, development skills, experience and portfolio."
        />
        <meta property="og:url" content="https://theadarsh.vercel.app/" />
        <meta
          property="og:image"
          content="https://theadarsh.vercel.app/og-image.png"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="The Adarsh | Developer Portfolio" />
        <meta
          name="twitter:description"
          content="Explore my projects, skills and portfolio."
        />
        <meta
          name="twitter:image"
          content="https://theadarsh.vercel.app/og-image.png"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://theadarsh.vercel.app/#person",
                  name: "Adarsh Patel",
                  url: "https://theadarsh.vercel.app/",
                  jobTitle: "Developer",
                  sameAs: [
                    "https://github.com/adarshpatel111",
                    "https://www.linkedin.com/in/adarsh-patel-5b219a376",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://theadarsh.vercel.app/#website",
                  url: "https://theadarsh.vercel.app/",
                  name: "The Adarsh",
                  publisher: {
                    "@id": "https://theadarsh.vercel.app/#person",
                  },
                },
              ],
            }),
          }}
        />

        <Meta />
        <Links />
      </head>

      <body>
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
          <Navbar />
          <Toaster />
          {children}
          <Footer />
          <ScrollRestoration />
          <Scripts />
        </ThemeProvider>
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
