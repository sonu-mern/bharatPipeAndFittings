import { PiWhatsappLogo } from "react-icons/pi";
import { useI18n } from "../../i18n/i18nContext";
import { whatsappLink } from "../../utils/helperFunction";
import styles from "./FloatingWhatsappButton.module.css";

const FloatingWhatsappButton = () => {
  const { t } = useI18n();

  return (
    <a
      href={whatsappLink(t("whatsapp.general"))}
      className={styles.button}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t("floating.label")} ${t("common.newTab")}`}
    >
      <PiWhatsappLogo className={styles.icon} aria-hidden="true" />
      <span className={styles.label} aria-hidden="true">
        {t("floating.short")}
      </span>
    </a>
  );
};

export default FloatingWhatsappButton;
