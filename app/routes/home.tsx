import type { Route } from "./+types/home";
import HeroSection from "~/components/Home/HeroSection";
import { FloatingSkillsShowcase } from "~/components/ui/devsloka-ui/FloatingSkillsShowcase";
import { FloatingDots } from "~/components/ui/devsloka-ui/FloatingDots";
import { useTheme } from "~/components/theme-provider";
import ProjectSection from "~/components/Home/ProjectSection";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Adarsh" },
    { name: "description", content: "Welcome to Adarsh's PortFolio!" },
    { icon: "/favicon.ico" },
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
