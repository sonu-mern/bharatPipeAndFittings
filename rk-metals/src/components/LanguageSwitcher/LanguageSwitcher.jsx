import { useEffect, useId, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { PiCaretDown, PiCheck, PiGlobeSimple } from "react-icons/pi";
import { useI18n } from "../../i18n/i18nContext";
import { DEFAULT_LANG, withLang } from "../../i18n/languages";
import { cx } from "../../utils/helperFunction";
import styles from "./LanguageSwitcher.module.css";

// Language links are real <a href> elements (shareable, crawlable, work without JS);
// a plain click switches in place without reloading.
// variant="menu": globe button + dropdown (top bar). variant="inline": all languages side by side (mobile menu).
const LanguageSwitcher = ({ variant = "menu", className }) => {
  const { lang, language, languages, t, switchLanguage } = useI18n();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);
  const listId = useId();
  const currentPath = `${location.pathname}${location.search}${location.hash}`;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event) => {
      if (!wrapRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const choose = async (event, code) => {
    // Let Ctrl / Cmd / Shift / middle clicks open the link normally
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setOpen(false);
    await switchLanguage(code);
    if (variant === "menu") buttonRef.current?.focus();
  };

  const links = languages.map((item) => {
    const isCurrent = item.code === lang;
    return (
      <li key={item.code}>
        <a
          href={withLang(currentPath, item.code)}
          hrefLang={item.code}
          lang={item.code}
          aria-current={isCurrent ? "true" : undefined}
          className={cx(styles.option, isCurrent && styles.current)}
          onClick={(event) => choose(event, item.code)}
        >
          <span className={styles.native}>{item.nativeName}</span>
          {variant === "menu" && item.code !== DEFAULT_LANG && (
            <span className={styles.english} lang="en">
              {item.name}
            </span>
          )}
          {variant === "menu" && isCurrent && <PiCheck className={styles.check} aria-hidden="true" />}
        </a>
      </li>
    );
  });

  if (variant === "inline") {
    return (
      <nav className={cx(styles.inline, className)} aria-label={t("lang.label")}>
        <p className={styles.inlineTitle}>
          <PiGlobeSimple aria-hidden="true" /> {t("lang.label")}
        </p>
        <ul className={styles.inlineList}>{links}</ul>
      </nav>
    );
  }

  return (
    <div
      ref={wrapRef}
      className={cx(styles.menu, className)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
      >
        <PiGlobeSimple className={styles.globe} aria-hidden="true" />
        <span className="sr-only">{t("lang.label")}: </span>
        <span lang={lang}>{language.nativeName}</span>
        <PiCaretDown className={cx(styles.caret, open && styles.caretOpen)} aria-hidden="true" />
      </button>
      <ul id={listId} className={styles.dropdown} hidden={!open}>
        {links}
      </ul>
    </div>
  );
};

export default LanguageSwitcher;
