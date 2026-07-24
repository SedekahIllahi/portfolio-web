"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div
        className={cn(
          "size-9 rounded-lg bg-[var(--color-surface-2)] border border-[var(--color-border)]",
          className
        )}
        aria-hidden="true"
      />
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "size-9 inline-flex items-center justify-center rounded-lg",
        "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
        "bg-transparent hover:bg-[var(--color-surface-2)]",
        "border border-transparent hover:border-[var(--color-border)]",
        "transition-all duration-200 cursor-pointer",
        className
      )}
    >
      {theme === "dark" ? (
        <Sun size={16} strokeWidth={1.75} />
      ) : (
        <Moon size={16} strokeWidth={1.75} />
      )}
    </button>
  );
}
