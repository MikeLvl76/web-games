"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "../provider/theme";
import { Button } from "../ui/button";

export default function ThemeSwitch() {
  const { theme, toggleDarkTheme } = useTheme();
  const ThemeIcon = theme === "dark" ? MoonIcon : SunIcon;

  return (
    <Button
      onClick={toggleDarkTheme}
      className="hover:cursor-pointer rounded-full"
    >
      <ThemeIcon className="hover:cursor-pointer size-5 sm:size-7 text-yellow-600 fill-yellow-700 dark:text-slate-100 dark:fill-slate-100" />
    </Button>
  );
}
