import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/**
 * Light, dark, or whatever the device is set to — plus an independent high
 * contrast mode for anyone who needs stronger separation than the standard
 * palette gives. Both choices are stored locally and applied by toggling
 * classes on <html>, which the tokens in index.css react to. Nothing is read
 * during render, so the server and first client render agree.
 */
const ThemeContext = createContext({
  theme: "system",
  resolved: "light",
  setTheme: () => {},
  contrast: "normal",
  toggleContrast: () => {},
});

const STORAGE_KEY = "avt-theme";
const CONTRAST_KEY = "avt-contrast";

/** Runs in <head> before the first paint, so a dark page never flashes white. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${STORAGE_KEY}"),r=document.documentElement,d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";r.classList.toggle("contrast-high",localStorage.getItem("${CONTRAST_KEY}")==="high")}catch(e){}`;

export function ThemeProvider({ children }) {
  // null until the stored choice is read, so nothing overrides THEME_SCRIPT.
  const [stored, setThemeState] = useState(null);
  const theme = stored || "system";
  const [resolved, setResolved] = useState("light");
  const [contrast, setContrast] = useState("normal");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    setThemeState(saved === "light" || saved === "dark" ? saved : "system");
    if (window.localStorage.getItem(CONTRAST_KEY) === "high") setContrast("high");
  }, []);

  useEffect(() => {
    if (!stored) return undefined;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const next = theme === "system" ? (media.matches ? "dark" : "light") : theme;
      setResolved(next);
      document.documentElement.classList.toggle("dark", next === "dark");
      document.documentElement.classList.toggle("contrast-high", contrast === "high");
      document.documentElement.style.colorScheme = next;
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [stored, theme, contrast]);

  const setTheme = useCallback((next) => {
    setThemeState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const toggleContrast = useCallback(() => {
    setContrast((current) => {
      const next = current === "high" ? "normal" : "high";
      window.localStorage.setItem(CONTRAST_KEY, next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ theme, resolved, setTheme, contrast, toggleContrast }),
    [theme, resolved, setTheme, contrast, toggleContrast],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}