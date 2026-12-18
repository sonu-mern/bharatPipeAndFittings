import { useCallback, useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { useA11y } from "../a11y/a11yContext";
import { useI18n } from "../i18n/i18nContext";
import { THEME_STORAGE_KEY, ThemeContext, syncThemeColorMeta } from "./themeContext";

const readSavedTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
};

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  syncThemeColorMeta();
};

// The inline script in index.html sets data-theme before first paint (no flash);
// this provider reads it, keeps React in sync and handles switching.
const ThemeProvider = ({ children }) => {
  const { announce, reduceMotion } = useA11y();
  const { t } = useI18n();
  const [theme, setThemeState] = useState(() =>
    document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"
  );

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // With DEFAULT_THEME = "system", follow the device setting until the visitor picks a theme
  useEffect(() => {
    if (document.documentElement.getAttribute("data-theme-default") !== "system") return undefined;
    const media = window.matchMedia?.("(prefers-color-scheme: light)");
    if (!media) return undefined;
    const onChange = (event) => {
      if (!readSavedTheme()) setThemeState(event.matches ? "light" : "dark");
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const setTheme = useCallback(
    (next) => {
      if (next !== "light" && next !== "dark") return;
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Storage blocked (private mode): the theme still switches for this visit
      }
      announce(t(next === "light" ? "theme.lightOn" : "theme.darkOn"));
      if (next === theme) return;

      const update = () => {
        flushSync(() => setThemeState(next));
        applyTheme(next);
      };

      if (typeof document.startViewTransition === "function" && !reduceMotion) {
        document.startViewTransition(update);
      } else {
        update();
      }
    },
    [theme, announce, reduceMotion, t]
  );

  const toggleTheme = useCallback(() => setTheme(theme === "dark" ? "light" : "dark"), [setTheme, theme]);

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export default ThemeProvider;
