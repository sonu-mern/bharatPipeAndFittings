import { LogoMark } from "../Logo/Logo";
import { useI18n } from "../../i18n/i18nContext";
import styles from "./Loader.module.css";

const Loader = () => {
  const { t } = useI18n();
  return (
    <div className={styles.wrap} role="status" aria-live="polite">
      <div className={styles.ring}>
        <LogoMark className={styles.mark} />
      </div>
      <span className="sr-only">{t("common.loading")}</span>
    </div>
  );
};

export default Loader;
