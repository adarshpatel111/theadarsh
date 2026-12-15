import { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  radius: number;
  speed: number;
}

export interface FloatingDotsProps {
  count?: number;
  color?: string;
  minRadius?: number;
  maxRadius?: number;
  minSpeed?: number;
  maxSpeed?: number;
  className?: string;
}

export function FloatingDots({
  count = 50,
  color = "white",
  minRadius = 1,
  maxRadius = 3,
  minSpeed = 0.5,
  maxSpeed = 2,
  className = "",
}: FloatingDotsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<Dot[]>([]);
  const animationRef = useRef<number | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: -9999, y: -9999 });

  // Deterministic PRNG — SSR-safe if ever server rendered
  const seeded = (seed: number) => {
    let s = seed;
    return () => {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
  };

  const initDots = (width: number, height: number): Dot[] => {
    const rand = seeded(42);
    return Array.from({ length: count }).map(() => ({
      x: rand() * width,
      y: rand() * height,
      radius: rand() * (maxRadius - minRadius) + minRadius,
      speed: rand() * (maxSpeed - minSpeed) + minSpeed,
    }));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const { width, height } = parent.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dotsRef.current = initDots(width, height);
    };

    const draw = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const { width, height } = parent.getBoundingClientRect();

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;

      dotsRef.current.forEach((dot) => {
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const update = (width: number, height: number) => {
      const mouse = mouseRef.current;

      dotsRef.current = dotsRef.current.map((dot) => {
        let { x, y } = dot;
        y -= dot.speed;

        // Cursor repel — pushes dots away within 90px
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 90 && dist > 0) {
          const force = (90 - dist) / 90;
          x += (dx / dist) * force * 1.5;
          y += (dy / dist) * force * 1.5;
        }

        // Wrap
        if (y < -dot.radius * 2) {
          y = height + dot.radius;
          x = Math.random() * width;
        }
        if (x < -dot.radius * 2) x = width + dot.radius;
        if (x > width + dot.radius * 2) x = -dot.radius;

        return { ...dot, x, y };
      });
    };

    const animate = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const { width, height } = parent.getBoundingClientRect();

      update(width, height);
      draw();
      animationRef.current = requestAnimationFrame(animate);
    };

    resize();

    if (prefersReducedMotion) {
      // Static frame — draw once, no animation loop
      draw();
    } else {
      animationRef.current = requestAnimationFrame(animate);
    }

    const onMouseMove = (e: MouseEvent) => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [count, color, minRadius, maxRadius, minSpeed, maxSpeed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    />
  );
}