import { PiPhoneCall, PiWhatsappLogo } from "react-icons/pi";
import { Diamonds, Stripes } from "../Decor/Decor";
import Reveal from "../Reveal/Reveal";
import NewTabHint from "../A11y/NewTabHint";
import { useI18n } from "../../i18n/i18nContext";
import { constantValue } from "../../utils/constantValue";
import { telLink, whatsappLink } from "../../utils/helperFunction";
import styles from "./CtaBand.module.css";

const CtaBand = () => {
  const { t } = useI18n();
  const [primaryPhone] = constantValue.phones;

  return (
    <section className={styles.wrap} aria-labelledby="cta-title">
      <div className="container">
        <Reveal className={styles.band}>
          <Stripes className={styles.stripes} tone="dark" />
          <Diamonds className={styles.diamonds} tone="dark" />
          <div className={styles.copy}>
            <p className={styles.kicker}>{t("cta.kicker")}</p>
            <h2 id="cta-title" className={styles.title}>
              {t("cta.title")}
            </h2>
            <p className={styles.text}>{t("cta.text")}</p>
          </div>
          <div className={styles.actions}>
            <a
              href={whatsappLink(t("whatsapp.general"))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark btn-whatsapp"
            >
              <PiWhatsappLogo aria-hidden="true" /> {t("cta.whatsapp")}
              <NewTabHint />
            </a>
            <a href={telLink(primaryPhone.number)} className="btn btn-dark-outline">
              <PiPhoneCall aria-hidden="true" /> {primaryPhone.display}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CtaBand;
