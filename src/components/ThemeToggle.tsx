"use client";

import { useTheme } from "@/lib/theme";
import { FiSettings } from "react-icons/fi";
import { useState } from "react";

const themes: { name: string; value: "dark" | "light" | "blue" | "green" | "purple" }[] = [
  { name: "Dark", value: "dark" },
  { name: "Light", value: "light" },
  { name: "Blue", value: "blue" },
  { name: "Green", value: "green" },
  { name: "Purple", value: "purple" },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg bg-surface/50 hover:bg-surface border border-border transition-colors"
        aria-label="Toggle theme"
        suppressHydrationWarning
      >
        <FiSettings className="w-5 h-5" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-48 rounded-lg bg-surface border border-border shadow-xl z-50 p-2">
            <div className="text-xs font-medium text-foreground/60 px-2 py-1 mb-1">
              Choose Theme
            </div>
            {themes.map((t) => (
              <button
                key={t.value}
                onClick={() => {
                  setTheme(t.value);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                  theme === t.value
                    ? "bg-accent/20 text-accent font-medium"
                    : "text-foreground/90 hover:bg-muted"
                }`}
                suppressHydrationWarning
              >
                {t.name}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

