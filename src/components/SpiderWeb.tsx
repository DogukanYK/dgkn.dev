"use client";

import { useEffect, useRef, type RefObject } from "react";

type Props = {
  containerRef: RefObject<HTMLElement | null>;
};

type Point = { x: number; y: number; vx: number; vy: number };

export default function SpiderWeb({ containerRef }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      // Skip canvas work on touch / reduced-motion users entirely
      return;
    }

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = false;
    const points: Point[] = [];
    const mouse = { x: -9999, y: -9999, active: false };

    // Tunable
    const POINT_COUNT = 70;
    const CONNECT_DISTANCE = 130;
    const MOUSE_INFLUENCE = 220;

    // Read accent color from CSS variable so the web matches the active theme
    const getAccent = () => {
      const v = getComputedStyle(document.documentElement)
        .getPropertyValue("--accent")
        .trim();
      return v || "#d4ff00";
    };
    const getFgRGB = () => {
      const v = getComputedStyle(document.documentElement)
        .getPropertyValue("--fg")
        .trim();
      // Approximate fg lightness — used for point dot color
      return v || "#f5f5f4";
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const init = () => {
      points.length = 0;
      for (let i = 0; i < POINT_COUNT; i++) {
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
        });
      }
    };

    const loop = () => {
      ctx.clearRect(0, 0, width, height);
      const accent = getAccent();
      const fg = getFgRGB();

      // Update points
      for (const p of points) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) {
          p.x = 0;
          p.vx *= -1;
        } else if (p.x > width) {
          p.x = width;
          p.vx *= -1;
        }
        if (p.y < 0) {
          p.y = 0;
          p.vy *= -1;
        } else if (p.y > height) {
          p.y = height;
          p.vy *= -1;
        }

        // Subtle attraction toward mouse
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < MOUSE_INFLUENCE) {
            const force = (1 - dist / MOUSE_INFLUENCE) * 0.04;
            p.x += dx * force;
            p.y += dy * force;
          }
        }
      }

      // Draw connections between points
      ctx.lineCap = "round";
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < CONNECT_DISTANCE) {
            const t = 1 - dist / CONNECT_DISTANCE;
            ctx.strokeStyle = withAlpha(fg, t * 0.18);
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw lines from points → mouse (the "spider on the web" anchor)
      if (mouse.active) {
        for (const p of points) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_INFLUENCE) {
            const t = 1 - dist / MOUSE_INFLUENCE;
            ctx.strokeStyle = withAlpha(accent, t * 0.55);
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Point dots
      for (const p of points) {
        ctx.fillStyle = withAlpha(fg, 0.4);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Mouse "spider" — the bright anchor where webs converge
      if (mouse.active) {
        ctx.fillStyle = withAlpha(accent, 0.9);
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2);
        ctx.fill();
        // Outer halo
        ctx.fillStyle = withAlpha(accent, 0.18);
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 8, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (raf) return;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        mouse.x >= 0 &&
        mouse.x <= width &&
        mouse.y >= 0 &&
        mouse.y <= height;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    // IntersectionObserver: only run RAF when section is visible
    const io = new IntersectionObserver(
      (entries) => {
        const next = entries[0]?.isIntersecting ?? false;
        if (next === visible) return;
        visible = next;
        if (visible) start();
        else stop();
      },
      { rootMargin: "10% 0px" },
    );
    io.observe(container);

    resize();
    init();
    container.addEventListener("mousemove", onMove);
    container.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", resize);

    return () => {
      stop();
      io.disconnect();
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

// Convert a CSS color string ("#d4ff00", "rgb(...)", etc.) to rgba-with-alpha.
// For hex shorthand, naive but sufficient for known theme tokens.
function withAlpha(color: string, alpha: number): string {
  const c = color.trim();
  if (c.startsWith("#")) {
    const hex = c.slice(1);
    let r = 0,
      g = 0,
      b = 0;
    if (hex.length === 3) {
      r = parseInt(hex[0] + hex[0], 16);
      g = parseInt(hex[1] + hex[1], 16);
      b = parseInt(hex[2] + hex[2], 16);
    } else if (hex.length === 6) {
      r = parseInt(hex.slice(0, 2), 16);
      g = parseInt(hex.slice(2, 4), 16);
      b = parseInt(hex.slice(4, 6), 16);
    }
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  if (c.startsWith("rgb(")) {
    return c.replace("rgb(", "rgba(").replace(")", `, ${alpha})`);
  }
  // Fallback — assume already rgba-compatible
  return c;
}
