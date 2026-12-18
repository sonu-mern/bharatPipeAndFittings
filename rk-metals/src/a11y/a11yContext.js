import { createContext, useContext } from "react";

export const A11Y_STORAGE_KEY = "rk-a11y";

// Text size steps (percent of the visitor's browser font size) for A- / A / A+
export const TEXT_SCALES = [90, 100, 112.5, 125, 137.5, 150];
export const DEFAULT_TEXT_SCALE = 100;

export const DEFAULT_A11Y = {
  textScale: DEFAULT_TEXT_SCALE,
  highContrast: false,
  highlightLinks: false,
  readableFont: false,
  textSpacing: false,
  pauseMotion: false,
  bigCursor: false,
};

export const A11yContext = createContext({
  settings: DEFAULT_A11Y,
  reduceMotion: false,
  panelOpen: false,
  setOption: () => {},
  toggleOption: () => {},
  changeTextSize: () => {},
  resetAll: () => {},
  openPanel: () => {},
  closePanel: () => {},
  announce: () => {},
});

export const useA11y = () => useContext(A11yContext);

export const readSavedA11y = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(A11Y_STORAGE_KEY) || "{}");
    const settings = { ...DEFAULT_A11Y };
    Object.keys(DEFAULT_A11Y).forEach((key) => {
      if (typeof saved[key] === typeof DEFAULT_A11Y[key]) settings[key] = saved[key];
    });
    if (!TEXT_SCALES.includes(settings.textScale)) settings.textScale = DEFAULT_TEXT_SCALE;
    return settings;
  } catch {
    return { ...DEFAULT_A11Y };
  }
};
