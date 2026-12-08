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

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState("system");
  const [resolved, setResolved] = useState("light");
  const [contrast, setContrast] = useState("normal");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") setThemeState(stored);
    if (window.localStorage.getItem(CONTRAST_KEY) === "high") setContrast("high");
  }, []);

  useEffect(() => {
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
  }, [theme, contrast]);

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