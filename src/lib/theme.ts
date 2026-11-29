/* Lyst eller mørkt utseende («kveldsmodus»).
   Følger telefonen eller PC-en til du selv har trykket på lampa på forsiden. Da huskes valget
   på denne enheten. Fargene ligger i global.css under [data-theme="dark"]. */
import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const KEY = "rv-theme";
/** bakgrunnsfargen, så feltet rundt nettleseren får samme farge som siden */
const BAR: Record<Theme, string> = { light: "#FBF6EE", dark: "#1A1729" };

const system = typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null;
const listeners = new Set<() => void>();

function chosen(): Theme | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "dark" || v === "light" ? v : null;
  } catch {
    return null;
  }
}

let theme: Theme = chosen() ?? (system?.matches ? "dark" : "light");

function apply() {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BAR[theme]);
  listeners.forEach((fn) => fn());
}

/** Kalles én gang når appen starter. (index.html setter fargene enda tidligere, så siden ikke blinker.) */
export function startTheme() {
  apply();
  system?.addEventListener("change", (e) => {
    if (chosen()) return;
    theme = e.matches ? "dark" : "light";
    apply();
  });
}

export function toggleTheme() {
  theme = theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* privat modus: valget gjelder til siden lukkes */
  }
  apply();
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export const useTheme = (): Theme => useSyncExternalStore(subscribe, () => theme);
