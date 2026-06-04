"use client";

/**
 * Light/dark theme toggle button.
 */

import { useTheme } from "@/contexts/ThemeContext";
import { cn } from "@/lib/utils";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme, mounted } = useTheme();

  if (!mounted) {
    return (
      <div
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-xl border border-brand-teal/20",
          className,
        )}
        aria-hidden
      />
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-xl border border-brand-teal/20",
        "bg-white/50 text-brand-dark-navy transition-colors hover:bg-brand-teal/10",
        "dark:border-brand-teal/30 dark:bg-brand-dark-navy/50 dark:text-brand-white dark:hover:bg-brand-teal/20",
        className,
      )}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      {theme === "light" ? (
        <Moon className="h-5 w-5" />
      ) : (
        <Sun className="h-5 w-5" />
      )}
    </button>
  );
}
