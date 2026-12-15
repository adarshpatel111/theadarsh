import React from "react";
import { Home, BookOpen, AtSign, LayoutDashboard, Menu } from "lucide-react";
import { Button } from "~/components/ui/button";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "~/components/ui/sheet";
import { Link, useLocation } from "react-router";
import { ModeToggle } from "~/components/mode-toggle";
import { cn } from "~/lib/utils";

const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const navItems = [
    { index: "00", label: "Home", icon: Home, href: "/" },
    { index: "01", label: "Resume", icon: BookOpen, href: "/resume" },
    { index: "02", label: "Projects", icon: LayoutDashboard, href: "/projects" },
    { index: "03", label: "Contact", icon: AtSign, href: "/contact-me" },
  ];

  return (
    <div className="fixed inset-x-0 top-4 z-50 px-3 sm:px-4">
      <header className="pointer-events-auto mx-auto max-w-6xl overflow-hidden rounded-xl border border-primary/10 bg-background/70 shadow-md backdrop-blur-lg">
        {/* Main bar */}
        <div className="flex items-center justify-between gap-2 px-3 py-2.5 sm:px-5 sm:py-3">
          {/* Brand with status line */}
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <div className="relative h-9 w-9 sm:h-10 sm:w-10">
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
              <div className="gradient-text absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xl sm:text-2xl">
                A
              </div>
            </div>
            <div className="flex flex-col">
              <span className="gradient-text text-base font-semibold leading-tight sm:text-lg">
                TheAdarsh
              </span>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.2em] text-primary/40 sm:block">
                MERN · Next.js · AI
              </span>
            </div>
          </Link>

          {/* Desktop nav — numbered mono items */}
          <nav className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    "group relative flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors",
                    isActive
                      ? "text-primary"
                      : "text-primary/45 hover:text-primary",
                  )}
                >
                  <span className="text-primary/25 group-hover:text-primary/40">
                    {item.index}
                  </span>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-3 right-3 h-px bg-primary"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <ModeToggle />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle className="font-mono text-xs uppercase tracking-[0.2em] text-primary/60">
                    Navigate
                  </SheetTitle>
                </SheetHeader>
                <nav className="space-y-1 p-4">
                  {navItems.map((menu) => {
                    const isActive = pathname === menu.href;
                    const Icon = menu.icon;
                    return (
                      <SheetClose asChild key={menu.href}>
                        <Link
                          to={menu.href}
                          className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                            isActive
                              ? "bg-primary/10 text-primary"
                              : "text-foreground/70 hover:bg-muted hover:text-foreground",
                          )}
                        >
                          <span className="font-mono text-[10px] text-primary/30">
                            {menu.index}
                          </span>
                          <Icon className="h-4 w-4" />
                          {menu.label}
                        </Link>
                      </SheetClose>
                    );
                  })}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Scroll progress — bottom edge of navbar */}
        <motion.div
          className="h-px origin-left bg-primary"
          style={{ scaleX }}
        />
      </header>
    </div>
  );
};

export default Navbar;