import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { constantValue } from "../utils/constantValue";
import { I18nContext } from "./i18nContext";
import { DEFAULT_LANG, LANGUAGES, getLangFromPath, getLanguage, saveLang, withLang } from "./languages";
import { getCachedLocales, loadLocale } from "./loadLocale";
import { localizeProducts } from "./localizeProducts";
import { createTranslator, lookup } from "./translate";

// Hindi / Marathi web fonts (Devanagari glyphs only - Latin text keeps Montserrat / Playfair)
const DEVANAGARI_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Mukta:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@500;600;700&display=swap";

const ensureScriptFonts = (script) => {
  if (script !== "deva" || document.getElementById("i18n-deva-fonts")) return;
  const link = document.createElement("link");
  link.id = "i18n-deva-fonts";
  link.rel = "stylesheet";
  link.href = DEVANAGARI_FONTS_HREF;
  document.head.appendChild(link);
};

// The URL decides the language ("/hi/..." = Hindi). main.jsx preloads that language
// before the first render, so pages never flash in English.
const I18nProvider = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const urlLang = getLangFromPath(location.pathname);
  const [locales, setLocales] = useState(getCachedLocales);
  const [message, setMessage] = useState("");
  const announceChange = useRef(false);

  // Fallback for client-side navigation to a language that is not loaded yet
  useEffect(() => {
    if (locales[urlLang]) return undefined;
    let active = true;
    loadLocale(urlLang).then((dict) => {
      if (active) setLocales((prev) => ({ ...prev, [urlLang]: dict }));
    });
    return () => {
      active = false;
    };
  }, [urlLang, locales]);

  const lang = locales[urlLang] ? urlLang : DEFAULT_LANG;
  const language = getLanguage(lang);
  const dict = locales[lang];

  const t = useMemo(() => {
    const city = lookup(dict, "contactInfo.city") ?? lookup(locales.en, "contactInfo.city");
    return createTranslator(dict, locales.en, { company: constantValue.companyName, city });
  }, [dict, locales.en]);

  const products = useMemo(
    () => localizeProducts(lang === DEFAULT_LANG ? null : dict.productContent),
    [lang, dict]
  );

  // Spec table row labels: translated when available, English key otherwise
  const specLabel = useCallback((key) => (dict.specLabels && dict.specLabels[key]) || key, [dict]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("lang", lang);
    root.setAttribute("data-script", language.script);
    ensureScriptFonts(language.script);
  }, [lang, language.script]);

  // Announce the change to screen readers, in the new language
  useEffect(() => {
    if (!announceChange.current) return undefined;
    announceChange.current = false;
    setMessage("");
    const timer = setTimeout(() => setMessage(t("lang.changed", { language: language.nativeName })), 80);
    return () => clearTimeout(timer);
  }, [lang, t, language.nativeName]);

  const localePath = useCallback((to) => withLang(to, lang), [lang]);
  const localeUrl = useCallback((path = "/") => `${constantValue.siteUrl}${withLang(path, lang)}`, [lang]);

  const switchLanguage = useCallback(
    async (code) => {
      saveLang(code);
      if (code === lang) return;
      const next = await loadLocale(code);
      setLocales((prev) => (prev[code] ? prev : { ...prev, [code]: next }));
      announceChange.current = true;
      const current = `${location.pathname}${location.search}${location.hash}`;
      // langSwitch tells ScrollManager to keep the scroll position
      navigate(withLang(current, code), { state: { langSwitch: true } });
    },
    [lang, location.pathname, location.search, location.hash, navigate]
  );

  const value = useMemo(
    () => ({ lang, language, languages: LANGUAGES, t, products, specLabel, localePath, localeUrl, switchLanguage }),
    [lang, language, t, products, specLabel, localePath, localeUrl, switchLanguage]
  );

  return (
    <I18nContext.Provider value={value}>
      {children}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {message}
      </div>
    </I18nContext.Provider>
  );
};

export default I18nProvider;
