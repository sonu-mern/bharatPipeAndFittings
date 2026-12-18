import { PiCircleHalf, PiEnvelopeSimple, PiPhoneCall } from "react-icons/pi";
import { DEFAULT_TEXT_SCALE, TEXT_SCALES, useA11y } from "../../a11y/a11yContext";
import { useI18n } from "../../i18n/i18nContext";
import A11yButton from "../A11y/A11yButton";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import { constantValue } from "../../utils/constantValue";
import { cx, telLink } from "../../utils/helperFunction";
import styles from "./TopBar.module.css";

// GIGW-style top strip: contact on the left (lines up with the logo),
// A- / A / A+, contrast, accessibility and language on the right (lines up with "Get a Quote").
// "Skip to main content" is the focus-only link in Layout.jsx; "Screen Reader Access" is in the footer.
const TopBar = () => {
  const [primary, alternate] = constantValue.phones;
  const { settings, changeTextSize, toggleOption } = useA11y();
  const { t } = useI18n();
  const scaleIndex = TEXT_SCALES.indexOf(settings.textScale);

  return (
    <section className={styles.topBar} aria-label={t("topBar.region")}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.links}>
          <a href={telLink(primary.number)} className={styles.link}>
            <PiPhoneCall aria-hidden="true" />
            {primary.display}
          </a>
          {alternate && (
            <a href={telLink(alternate.number)} className={cx(styles.link, styles.hideSm)}>
              {alternate.display}
            </a>
          )}
          <a href={`mailto:${constantValue.companyEmail}`} className={cx(styles.link, styles.hideMd)}>
            <PiEnvelopeSimple aria-hidden="true" />
            {constantValue.companyEmail}
          </a>
        </div>

        <div className={styles.actions}>
          <div className={styles.tools} role="group" aria-label={t("topBar.tools")}>
            <button
              type="button"
              className={styles.tool}
              onClick={() => changeTextSize(-1)}
              disabled={scaleIndex <= 0}
            >
              A-<span className="sr-only"> {t("topBar.decrease")}</span>
            </button>
            <button
              type="button"
              className={cx(styles.tool, settings.textScale === DEFAULT_TEXT_SCALE && styles.toolActive)}
              onClick={() => changeTextSize(0)}
            >
              A<span className="sr-only"> {t("topBar.normal")}</span>
            </button>
            <button
              type="button"
              className={styles.tool}
              onClick={() => changeTextSize(1)}
              disabled={scaleIndex >= TEXT_SCALES.length - 1}
            >
              A+<span className="sr-only"> {t("topBar.increase")}</span>
            </button>
            <button
              type="button"
              className={cx(styles.tool, settings.highContrast && styles.toolActive)}
              onClick={() => toggleOption("highContrast")}
              aria-pressed={settings.highContrast}
              aria-label={t("topBar.highContrast")}
              title={t("topBar.highContrast")}
            >
              <PiCircleHalf aria-hidden="true" />
            </button>
            <A11yButton withLabel className={styles.hideXs} />
          </div>

          <LanguageSwitcher className={styles.language} />
        </div>
      </div>
    </section>
  );
};

export default TopBar;
