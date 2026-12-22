"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

/** Neutral surface and ink colours for controls that sit on the page shell. */
export const HOMEPAGE_SURFACE_APPEARANCE =
  "text-my-ink dark:hover:bg-my-shell focus-visible:border-my-focus focus-visible:ring-my-focus/40 hover:bg-my-shell";

const HOMEPAGE_MENU_ITEM = "rounded rounded-ee-lg";

interface ThemeToggleProps {
  /**
   * Use the homepage editorial button treatment instead of the brand-green
   * button shared by the rest of the site.
   */
  variant?: "default" | "editorial";
}

export function ThemeToggle({ variant = "default" }: ThemeToggleProps) {
  const { setTheme } = useTheme();
  const isEditorial = variant === "editorial";

  if (isEditorial) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className={cn(
              HOMEPAGE_SURFACE_APPEARANCE,
              "border-my-rule min-h-11 min-w-11 rounded-none rounded-ee-xl border bg-transparent focus-visible:ring-[3px] dark:bg-transparent dark:hover:bg-transparent",
            )}
          >
            <Sun className="h-[18px] w-[18px] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
            <Moon className="absolute h-[18px] w-[18px] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="bg-my-surface border-my-rule rounded-lg"
        >
          {(["light", "dark", "system"] as const).map((name) => (
            <DropdownMenuItem
              key={name}
              className={HOMEPAGE_MENU_ITEM}
              onClick={() => setTheme(name)}
            >
              {name[0].toUpperCase() + name.slice(1)}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="brand-green"
          size="icon"
        >
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
