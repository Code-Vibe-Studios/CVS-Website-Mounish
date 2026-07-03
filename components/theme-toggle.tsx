"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const saved = window.localStorage.getItem("cvs-theme");
    const next = saved ? saved === "dark" : !window.matchMedia("(prefers-color-scheme: light)").matches;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    window.localStorage.setItem("cvs-theme", next ? "dark" : "light");
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle} aria-label="Toggle colour theme">
      <span aria-hidden="true">{dark ? "☾" : "☀"}</span>
      <span>{dark ? "Dark" : "Light"}</span>
    </button>
  );
}
