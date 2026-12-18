import { PiMoon, PiSun } from "react-icons/pi";
import { useTheme } from "../../theme/themeContext";
import { useI18n } from "../../i18n/i18nContext";
import { cx } from "../../utils/helperFunction";
import styles from "./ThemeToggle.module.css";

// Shows the theme you will switch to: sun in dark mode, moon in light mode
const ThemeToggle = ({ className }) => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";
  const label = isDark ? t("theme.toLight") : t("theme.toDark");

  return (
    <button
      type="button"
      className={cx(styles.toggle, isDark && styles.isDark, className)}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <PiSun className={cx(styles.icon, styles.sun)} aria-hidden="true" />
      <PiMoon className={cx(styles.icon, styles.moon)} aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
