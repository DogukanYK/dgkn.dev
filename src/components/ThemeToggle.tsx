"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

/**
 * Segmented pill toggle — same visual language as LocaleSwitcher.
 * Two square icon cells inside the rounded tray; active cell inverts.
 */
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Render a stable shell during SSR; only flip to actual theme post-mount
  // so we don't mismatch between server (always renders one) and client.
  const isDark = mounted && resolvedTheme === "dark";
  const lightActive = mounted && !isDark;
  const darkActive = mounted && isDark;

  return (
    <div
      role="tablist"
      aria-label="Theme"
      className="inline-flex p-[3px] border border-line rounded-full"
      style={{
        background: "color-mix(in srgb, var(--bg-soft) 80%, transparent)",
      }}
    >
      <Cell
        active={lightActive}
        onClick={() => setTheme("light")}
        ariaLabel="Light theme"
        Icon={Sun}
      />
      <Cell
        active={darkActive}
        onClick={() => setTheme("dark")}
        ariaLabel="Dark theme"
        Icon={Moon}
      />
    </div>
  );
}

type CellProps = {
  active: boolean;
  onClick: () => void;
  ariaLabel: string;
  Icon: typeof Sun;
};

function Cell({ active, onClick, ariaLabel, Icon }: CellProps) {
  return (
    <button
      type="button"
      role="tab"
      onClick={onClick}
      aria-pressed={active}
      aria-selected={active}
      aria-label={ariaLabel}
      className={`
        inline-flex items-center justify-center
        w-[1.85rem] h-[1.85rem] rounded-full
        transition-[background-color,color,transform] duration-[250ms]
        active:scale-[0.94]
        ${active ? "bg-fg text-bg" : "text-muted hover:text-fg"}
      `}
    >
      <Icon className="w-[14px] h-[14px]" strokeWidth={2} />
    </button>
  );
}
