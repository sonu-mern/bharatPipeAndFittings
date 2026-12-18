import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { syncThemeColorMeta } from "../theme/themeContext";
import { useI18n } from "../i18n/i18nContext";
import {
  A11Y_STORAGE_KEY,
  A11yContext,
  DEFAULT_A11Y,
  DEFAULT_TEXT_SCALE,
  TEXT_SCALES,
  readSavedA11y,
} from "./a11yContext";

const READABLE_FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&display=swap";

// Mirrors the inline script in index.html (which applies saved settings before first paint)
const applyToDocument = (settings) => {
  const root = document.documentElement;
  const setFlag = (attr, on, value) => (on ? root.setAttribute(attr, value) : root.removeAttribute(attr));

  root.style.setProperty("--a11y-text-scale", String(settings.textScale / 100));
  setFlag("data-a11y-large-text", settings.textScale > DEFAULT_TEXT_SCALE, "");
  setFlag("data-contrast", settings.highContrast, "high");
  setFlag("data-a11y-links", settings.highlightLinks, "on");
  setFlag("data-a11y-font", settings.readableFont, "readable");
  setFlag("data-a11y-spacing", settings.textSpacing, "on");
  setFlag("data-a11y-motion", settings.pauseMotion, "off");
  setFlag("data-a11y-cursor", settings.bigCursor, "big");

  if (settings.readableFont && !document.getElementById("a11y-readable-font")) {
    const link = document.createElement("link");
    link.id = "a11y-readable-font";
    link.rel = "stylesheet";
    link.href = READABLE_FONT_HREF;
    document.head.appendChild(link);
  }
  syncThemeColorMeta();
};

// On/off options that are announced to screen readers when toggled (labels come from a11y.options.*)
const TOGGLE_OPTIONS = ["highContrast", "highlightLinks", "readableFont", "textSpacing", "pauseMotion", "bigCursor"];

const A11yProvider = ({ children }) => {
  const { t } = useI18n();
  const [settings, setSettings] = useState(readSavedA11y);
  const [panelOpen, setPanelOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [osReducedMotion, setOsReducedMotion] = useState(
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  );
  const returnFocusRef = useRef(null);
  const messageTimer = useRef(null);

  useEffect(() => {
    applyToDocument(settings);
    try {
      localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Storage blocked: settings still apply for this visit
    }
  }, [settings]);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!media) return undefined;
    const onChange = (event) => setOsReducedMotion(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => () => clearTimeout(messageTimer.current), []);

  // Polite live region: clear first so repeating the same message is announced again
  const announce = useCallback((text) => {
    clearTimeout(messageTimer.current);
    setMessage("");
    messageTimer.current = setTimeout(() => setMessage(text), 60);
  }, []);

  const setOption = useCallback(
    (key, value) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
      if (TOGGLE_OPTIONS.includes(key)) {
        const option = t(`a11y.options.${key}.label`);
        announce(t(value ? "a11y.announce.on" : "a11y.announce.off", { option }));
      }
    },
    [announce, t]
  );

  const toggleOption = useCallback((key) => setOption(key, !settings[key]), [setOption, settings]);

  // direction: -1 smaller, 0 reset, +1 larger
  const changeTextSize = useCallback(
    (direction) => {
      const index = TEXT_SCALES.indexOf(settings.textScale);
      const nextIndex =
        direction === 0
          ? TEXT_SCALES.indexOf(DEFAULT_TEXT_SCALE)
          : Math.min(Math.max(index + direction, 0), TEXT_SCALES.length - 1);
      const next = TEXT_SCALES[nextIndex];
      setSettings((prev) => ({ ...prev, textScale: next }));
      announce(t("a11y.announce.textSize", { size: next }));
    },
    [announce, settings.textScale, t]
  );

  const resetAll = useCallback(() => {
    setSettings({ ...DEFAULT_A11Y });
    announce(t("a11y.announce.reset"));
  }, [announce, t]);

  const openPanel = useCallback(() => {
    returnFocusRef.current = document.activeElement;
    setPanelOpen(true);
  }, []);

  const closePanel = useCallback(() => {
    setPanelOpen(false);
    const target = returnFocusRef.current;
    if (target && document.contains(target)) setTimeout(() => target.focus(), 0);
  }, []);

  const value = useMemo(
    () => ({
      settings,
      reduceMotion: settings.pauseMotion || osReducedMotion,
      panelOpen,
      setOption,
      toggleOption,
      changeTextSize,
      resetAll,
      openPanel,
      closePanel,
      announce,
    }),
    [settings, osReducedMotion, panelOpen, setOption, toggleOption, changeTextSize, resetAll, openPanel, closePanel, announce]
  );

  return (
    <A11yContext.Provider value={value}>
      {children}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {message}
      </div>
    </A11yContext.Provider>
  );
};

export default A11yProvider;
