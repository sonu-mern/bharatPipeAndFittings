// Supported languages. English has no URL prefix; others live under /<code>/...
// To add a language: add it here, create locales/<code>.js (+ <code>.products.js)
// and register its loader in loadLocale.js.
export const DEFAULT_LANG = "en";
export const LANG_STORAGE_KEY = "rk-lang";

export const LANGUAGES = [
  { code: "en", name: "English", nativeName: "English", script: "latn", locale: "en-IN", ogLocale: "en_IN" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", script: "deva", locale: "hi-IN", ogLocale: "hi_IN" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", script: "deva", locale: "mr-IN", ogLocale: "mr_IN" },
];

export const getLanguage = (code) => LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];

// True for languages that use a URL prefix (everything except the default)
export const isPrefixLang = (code) => code !== DEFAULT_LANG && LANGUAGES.some((l) => l.code === code);

// "/hi/about" -> "hi", "/about" -> "en"
export const getLangFromPath = (pathname = "/") => {
  const first = pathname.split("/")[1];
  return isPrefixLang(first) ? first : DEFAULT_LANG;
};

// "/hi/about" -> "/about", "/hi" -> "/"
export const stripLang = (pathname = "/") => {
  const lang = getLangFromPath(pathname);
  if (lang === DEFAULT_LANG) return pathname || "/";
  return pathname.slice(lang.length + 1) || "/";
};

// ("/about", "hi") -> "/hi/about", ("/#products", "hi") -> "/hi#products", ("/hi/about", "en") -> "/about"
// Relative paths, hash-only links and external URLs are returned unchanged.
export const withLang = (to, lang) => {
  if (typeof to !== "string" || !to.startsWith("/")) return to;
  const [, path = "", rest = ""] = to.match(/^([^?#]*)(.*)$/) || [];
  const base = stripLang(path || "/");
  if (!isPrefixLang(lang)) return base + rest;
  return (base === "/" ? `/${lang}` : `/${lang}${base}`) + rest;
};

export const readSavedLang = () => {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return LANGUAGES.some((l) => l.code === saved) ? saved : null;
  } catch {
    return null;
  }
};

export const saveLang = (code) => {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, code);
  } catch {
    // Storage blocked: the language still applies for this visit
  }
};
