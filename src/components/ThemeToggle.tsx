"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Render a stable shell during SSR to avoid hydration mismatch.
  // The active indicator only mounts after hydration when we know the theme.
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <div
      role="group"
      aria-label="Theme"
      className="relative inline-flex items-center bg-bg-soft border border-line rounded-full p-1"
    >
      <ThemeButton
        active={mounted && !isDark}
        layoutId="theme-pill"
        animatedPill={mounted}
        onClick={() => setTheme("light")}
        ariaLabel="Switch to light mode"
        Icon={Sun}
      />
      <ThemeButton
        active={isDark}
        layoutId="theme-pill"
        animatedPill={mounted}
        onClick={() => setTheme("dark")}
        ariaLabel="Switch to dark mode"
        Icon={Moon}
      />
    </div>
  );
}

type ThemeButtonProps = {
  active: boolean;
  layoutId: string;
  animatedPill: boolean;
  onClick: () => void;
  ariaLabel: string;
  Icon: typeof Sun;
};

function ThemeButton({
  active,
  layoutId,
  animatedPill,
  onClick,
  ariaLabel,
  Icon,
}: ThemeButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={active}
      className="relative inline-flex items-center justify-center w-9 h-7 transition-colors"
    >
      {active && animatedPill && (
        <motion.span
          layoutId={layoutId}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="absolute inset-0 rounded-full bg-fg"
        />
      )}
      <Icon
        className={`relative z-10 w-3.5 h-3.5 ${
          active ? "text-bg" : "text-muted"
        }`}
        strokeWidth={2}
      />
    </button>
  );
}
