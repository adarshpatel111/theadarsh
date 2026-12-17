import type { Route } from "./+types/home";
import HeroSection from "~/components/Home/HeroSection";
import { FloatingSkillsShowcase } from "~/components/ui/devsloka-ui/FloatingSkillsShowcase";
import { FloatingDots } from "~/components/ui/devsloka-ui/FloatingDots";
import { useTheme } from "~/components/theme-provider";
import ProjectSection from "~/components/Home/ProjectSection";

export function meta({}: Route.MetaArgs) {
   return [
    { title: "Adarsh Patel | Developer Portfolio" },
    {
      name: "description",
      content:
        "Explore Adarsh Patel's software development projects, technical skills, experience and portfolio."
    },
    {
      name: "keywords",
      content:
        "Adarsh Patel, developer, software engineer, React, TypeScript, portfolio"
    },
    {
      tagName: "link",
      rel: "canonical",
      href: "https://theadarsh.vercel.app/"
    },
    {
      property: "og:type",
      content: "website"
    },
    {
      property: "og:title",
      content: "Adarsh Patel | Developer Portfolio"
    },
    {
      property: "og:description",
      content:
        "Explore my projects, technical skills and development work."
    },
    {
      property: "og:url",
      content: "https://theadarsh.vercel.app/"
    },
    {
      property: "og:image",
      content: "https://theadarsh.vercel.app/og-image.png"
    },
    {
      name: "twitter:card",
      content: "summary_large_image"
    },
    {
      name: "twitter:title",
      content: "Adarsh Patel | Developer Portfolio"
    },
    {
      name: "twitter:description",
      content: "Explore my development projects and portfolio."
    },
    {
      name: "twitter:image",
      content: "https://theadarsh.vercel.app/og-image.png"
    }
  ];
}

export default function Home() {
  const { theme } = useTheme();
  return (
    <div className="relative min-h-screen bg-background">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <FloatingDots
          className="h-full w-full"
          color={theme === "dark" ? "white" : "black"}
          count={80}
          minRadius={1.2}
          maxRadius={2.6}
          minSpeed={0.15}
          maxSpeed={0.65}
        />
      </div>

      <div className="relative z-10">
        <HeroSection />
        <FloatingSkillsShowcase />
        <ProjectSection />
      </div>
    </div>
  );
}
