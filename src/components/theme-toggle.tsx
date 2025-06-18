
"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [mounted, setMounted] = React.useState(false);
  // theme can be 'light', 'dark', or 'system'
  // resolvedTheme will be 'light' or 'dark' after 'system' is resolved
  const { setTheme, resolvedTheme } = useTheme();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render a placeholder button before the component is mounted on the client.
    // This version is static and won't cause hydration mismatches.
    // It can be disabled or show a generic state.
    return (
      <Button variant="ghost" size="icon" aria-label="Toggle theme" disabled>
        <Sun className="h-[1.2rem] w-[1.2rem]" /> {/* Default icon */}
        <span className="sr-only">Toggle theme</span>
      </Button>
    );
  }

  // Determine the target theme for the onClick and aria-label
  // based on the *currently resolved* theme.
  const targetThemeToSwitchTo = resolvedTheme === "light" ? "dark" : "light";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(targetThemeToSwitchTo)}
      aria-label={`Switch to ${targetThemeToSwitchTo} mode`}
    >
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
