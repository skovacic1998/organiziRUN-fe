"use client";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { readLocal, writeLocal } from "../lib/storage";

const subscribeToTheme = () => () => {};
const serverTheme = () => false;

function browserTheme() {
  const saved = readLocal("organizirun-theme");
  return saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
}

export function Header() {
  const savedTheme = useSyncExternalStore(subscribeToTheme, browserTheme, serverTheme);
  const [themeOverride, setThemeOverride] = useState<boolean | null>(null);
  const dark = themeOverride ?? savedTheme;
  function toggle() {
    const next = !dark;
    setThemeOverride(next);
    writeLocal("organizirun-theme", next ? "dark" : "light");
    document.documentElement.dataset.theme = next ? "dark" : "light";
  }
  return (
    <header>
      <Link className="logo" href="/">
        organizi<span>RUN</span>
      </Link>
      <button className="theme-toggle" onClick={toggle} aria-label="Promijeni temu">
        {dark ? "☀︎" : "☾"}
      </button>
    </header>
  );
}
