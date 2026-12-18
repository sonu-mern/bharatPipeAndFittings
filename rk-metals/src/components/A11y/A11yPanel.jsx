import { useEffect, useRef } from "react";
import {
  PiArrowCounterClockwise,
  PiArrowsOutLineHorizontal,
  PiBookOpenText,
  PiCircleHalf,
  PiCursor,
  PiLink,
  PiMoon,
  PiPause,
  PiPersonArmsSpread,
  PiSun,
  PiX,
} from "react-icons/pi";
import { DEFAULT_TEXT_SCALE, TEXT_SCALES, useA11y } from "../../a11y/a11yContext";
import useFocusTrap from "../../a11y/useFocusTrap";
import { useTheme } from "../../theme/themeContext";
import { useI18n } from "../../i18n/i18nContext";
import { Link } from "../../i18n/LocalizedLink";
import { cx } from "../../utils/helperFunction";
import styles from "./A11yPanel.module.css";

// Labels and hints come from a11y.options.<key> in the locale files
const readingOptions = [
  { key: "highlightLinks", icon: PiLink },
  { key: "readableFont", icon: PiBookOpenText },
  { key: "textSpacing", icon: PiArrowsOutLineHorizontal },
  { key: "pauseMotion", icon: PiPause },
  { key: "bigCursor", icon: PiCursor },
];

const OptionToggle = ({ id, icon: Icon, label, hint, pressed, onClick, stateLabel }) => (
  <button
    type="button"
    className={cx(styles.option, pressed && styles.optionOn)}
    aria-pressed={pressed}
    aria-labelledby={`${id}-label`}
    aria-describedby={`${id}-hint`}
    onClick={onClick}
  >
    <Icon className={styles.optionIcon} aria-hidden="true" />
    <span id={`${id}-label`} className={styles.optionLabel}>
      {label}
    </span>
    <span id={`${id}-hint`} className={styles.optionHint}>
      {hint}
    </span>
    <span className={styles.optionState} aria-hidden="true">
      {stateLabel}
    </span>
  </button>
);

const A11yPanel = () => {
  const { settings, panelOpen, closePanel, toggleOption, changeTextSize, resetAll } = useA11y();
  const { theme, setTheme } = useTheme();
  const { t } = useI18n();
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useFocusTrap(panelRef, panelOpen);

  useEffect(() => {
    if (!panelOpen) return undefined;
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") closePanel();
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [panelOpen, closePanel]);

  const scaleIndex = TEXT_SCALES.indexOf(settings.textScale);
  const option = (key) => t(`a11y.options.${key}`);
  const stateLabel = (on) => (on ? t("a11y.on") : t("a11y.off"));

  return (
    <>
      <div
        className={cx(styles.backdrop, panelOpen && styles.backdropOpen)}
        onClick={closePanel}
        aria-hidden="true"
      />
      <div
        id="a11y-panel"
        ref={panelRef}
        className={cx(styles.panel, panelOpen && styles.panelOpen)}
        role="dialog"
        aria-modal="true"
        aria-labelledby="a11y-title"
        aria-describedby="a11y-desc"
        aria-hidden={!panelOpen}
      >
        <div className={styles.head}>
          <h2 id="a11y-title" className={styles.title}>
            <PiPersonArmsSpread aria-hidden="true" /> {t("a11y.title")}
          </h2>
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            onClick={closePanel}
            aria-label={t("a11y.close")}
          >
            <PiX aria-hidden="true" />
          </button>
        </div>
        <p id="a11y-desc" className={styles.desc}>
          {t("a11y.description")}
        </p>

        <section className={styles.group} aria-labelledby="a11y-text-size">
          <h3 id="a11y-text-size" className={styles.groupTitle}>
            {t("a11y.textSize")}
          </h3>
          <div className={styles.sizeRow}>
            <button
              type="button"
              className={styles.sizeBtn}
              onClick={() => changeTextSize(-1)}
              disabled={scaleIndex <= 0}
            >
              A-<span className="sr-only"> {t("a11y.decrease")}</span>
            </button>
            <button
              type="button"
              className={styles.sizeBtn}
              onClick={() => changeTextSize(0)}
              disabled={settings.textScale === DEFAULT_TEXT_SCALE}
            >
              A<span className="sr-only"> {t("a11y.reset")}</span>
            </button>
            <button
              type="button"
              className={styles.sizeBtn}
              onClick={() => changeTextSize(1)}
              disabled={scaleIndex >= TEXT_SCALES.length - 1}
            >
              A+<span className="sr-only"> {t("a11y.increase")}</span>
            </button>
            <span className={styles.sizeValue}>
              <span className="sr-only">{t("a11y.currentSize")} </span>
              {settings.textScale}%
            </span>
          </div>
        </section>

        <section className={styles.group} aria-labelledby="a11y-colour">
          <h3 id="a11y-colour" className={styles.groupTitle}>
            {t("a11y.colour")}
          </h3>
          <div className={styles.themeRow} role="group" aria-label={t("a11y.colourTheme")}>
            <button
              type="button"
              className={cx(styles.themeBtn, theme === "dark" && styles.themeOn)}
              aria-pressed={theme === "dark"}
              onClick={() => setTheme("dark")}
            >
              <PiMoon aria-hidden="true" /> {t("a11y.dark")}
            </button>
            <button
              type="button"
              className={cx(styles.themeBtn, theme === "light" && styles.themeOn)}
              aria-pressed={theme === "light"}
              onClick={() => setTheme("light")}
            >
              <PiSun aria-hidden="true" /> {t("a11y.light")}
            </button>
          </div>
          <OptionToggle
            id="a11y-contrast"
            icon={PiCircleHalf}
            label={option("highContrast").label}
            hint={option("highContrast").hint}
            pressed={settings.highContrast}
            stateLabel={stateLabel(settings.highContrast)}
            onClick={() => toggleOption("highContrast")}
          />
        </section>

        <section className={styles.group} aria-labelledby="a11y-reading">
          <h3 id="a11y-reading" className={styles.groupTitle}>
            {t("a11y.reading")}
          </h3>
          <div className={styles.options}>
            {readingOptions.map(({ key, icon }) => (
              <OptionToggle
                key={key}
                id={`a11y-${key}`}
                icon={icon}
                label={option(key).label}
                hint={option(key).hint}
                pressed={settings[key]}
                stateLabel={stateLabel(settings[key])}
                onClick={() => toggleOption(key)}
              />
            ))}
          </div>
        </section>

        <button type="button" className={`btn btn-outline ${styles.reset}`} onClick={resetAll}>
          <PiArrowCounterClockwise aria-hidden="true" /> {t("a11y.resetAll")}
        </button>

        <nav className={styles.links} aria-label={t("a11y.help")}>
          <Link to="/accessibility" onClick={closePanel}>
            {t("a11y.statement")}
          </Link>
          <Link to="/accessibility#screen-readers" onClick={closePanel}>
            {t("a11y.screenReader")}
          </Link>
          <Link to="/sitemap" onClick={closePanel}>
            {t("a11y.sitemap")}
          </Link>
        </nav>
      </div>
    </>
  );
};

export default A11yPanel;
