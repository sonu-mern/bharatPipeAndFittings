import { PiPersonArmsSpread } from "react-icons/pi";
import { useA11y } from "../../a11y/a11yContext";
import { useI18n } from "../../i18n/i18nContext";
import { cx } from "../../utils/helperFunction";
import styles from "./A11yButton.module.css";

// Opens the Accessibility Options dialog. `withLabel` shows visible text next to the icon.
const A11yButton = ({ withLabel = false, className }) => {
  const { panelOpen, openPanel } = useA11y();
  const { t } = useI18n();

  return (
    <button
      type="button"
      className={cx(styles.button, withLabel && styles.withLabel, className)}
      onClick={openPanel}
      aria-haspopup="dialog"
      aria-expanded={panelOpen}
      aria-controls="a11y-panel"
      aria-label={withLabel ? undefined : t("a11y.button")}
      title={t("a11y.button")}
    >
      <PiPersonArmsSpread className={styles.icon} aria-hidden="true" />
      {withLabel && <span>{t("a11y.buttonShort")}</span>}
    </button>
  );
};

export default A11yButton;
