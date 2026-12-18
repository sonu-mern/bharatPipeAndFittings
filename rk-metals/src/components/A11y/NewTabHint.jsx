import { useI18n } from "../../i18n/i18nContext";

// Screen-reader hint for links that open a new tab or app (WhatsApp, external sites)
const NewTabHint = () => {
  const { t } = useI18n();
  return <span className="sr-only"> {t("common.newTab")}</span>;
};

export default NewTabHint;
