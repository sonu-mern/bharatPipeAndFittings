import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Global styles must load before component CSS modules so modules can override them
import "./styles/global.css";
import App from "./App.jsx";
import { DEFAULT_LANG, getLangFromPath, readSavedLang, withLang } from "./i18n/languages";
import { loadLocale } from "./i18n/loadLocale";

// Returning visitors get the language they chose last time,
// but only when the URL itself has no language prefix.
const resolveInitialLanguage = () => {
  const { pathname, search, hash } = window.location;
  const urlLang = getLangFromPath(pathname);
  const saved = readSavedLang();
  if (urlLang === DEFAULT_LANG && saved && saved !== DEFAULT_LANG && !/^\/en(\/|$)/.test(pathname)) {
    window.history.replaceState(window.history.state, "", withLang(`${pathname}${search}${hash}`, saved));
    return saved;
  }
  return urlLang;
};

const render = () =>
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <App />
    </StrictMode>
  );

// Load the page's language before the first render, so text never flashes in English
loadLocale(resolveInitialLanguage())
  .catch(() => {})
  .finally(render);
