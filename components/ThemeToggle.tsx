"use client";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = (localStorage.getItem("dumri-theme") as "dark" | "light") || "dark";
    setTheme(saved);
    document.body.classList.toggle("light", saved === "light");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.body.classList.toggle("light", next === "light");
    localStorage.setItem("dumri-theme", next);
  };

  return (
    <div onClick={toggle} style={{ width: 34, height: 34, borderRadius: 99, border: "1px solid var(--bd)", display: "grid", placeItems: "center", color: "var(--tx2)", fontSize: 14, cursor: "pointer" }}>
      {theme === "dark" ? "☾" : "☀"}
    </div>
  );
}
