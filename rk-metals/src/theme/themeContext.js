import { createContext, useContext } from "react";

export const THEME_STORAGE_KEY = "rk-theme";

// Browser UI colour (mobile address bar) for each theme
export const THEME_COLORS = {
  dark: "#0a0a0b",
  light: "#f7f4ee",
  highContrast: "#000000",
};

// Keeps <meta name="theme-color"> in sync with the active theme / high contrast mode
export const syncThemeColorMeta = () => {
  const root = document.documentElement;
  const color =
    root.getAttribute("data-contrast") === "high"
      ? THEME_COLORS.highContrast
      : THEME_COLORS[root.getAttribute("data-theme") === "light" ? "light" : "dark"];
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
};

export const ThemeContext = createContext({
  theme: "dark",
  setTheme: () => {},
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);
