import { PiCurrencyInr, PiLightning, PiPhoneCall, PiScales, PiSealCheck, PiStack, PiTruck, PiWhatsappLogo } from "react-icons/pi";
import Reveal from "../Reveal/Reveal";
import NewTabHint from "../A11y/NewTabHint";
import { useI18n } from "../../i18n/i18nContext";
import { rich } from "../../i18n/rich";
import { constantValue } from "../../utils/constantValue";
import { telLink, whatsappLink } from "../../utils/helperFunction";
import styles from "./WhyChooseUs.module.css";

// Text comes from why.reasons.<key> in the locale files
const reasons = [
  { key: "genuine", icon: PiSealCheck },
  { key: "weighing", icon: PiScales },
  { key: "rates", icon: PiCurrencyInr },
  { key: "quotes", icon: PiLightning },
  { key: "stock", icon: PiStack },
  { key: "dispatch", icon: PiTruck },
];

const WhyChooseUs = () => {
  const { t } = useI18n();
  const [primaryPhone] = constantValue.phones;

  return (
    <section className={`section ${styles.section}`} aria-labelledby="why-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <Reveal>
            <span className="eyebrow">{t("why.eyebrow")}</span>
            <h2 id="why-title" className={styles.title}>
              {rich(t("why.title"))}
            </h2>
            <p className={styles.text}>{t("why.text")}</p>
            <div className={styles.actions}>
              <a href={whatsappLink(t("whatsapp.general"))} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                <PiWhatsappLogo aria-hidden="true" /> {t("why.whatsapp")}
                <NewTabHint />
              </a>
              <a href={telLink(primaryPhone.number)} className="btn btn-outline">
                <PiPhoneCall aria-hidden="true" /> {t("why.call")}
              </a>
            </div>
          </Reveal>
        </div>

        <ol className={styles.grid}>
          {reasons.map(({ key, icon: Icon }, index) => {
            const reason = t(`why.reasons.${key}`);
            return (
              <Reveal as="li" key={key} className={styles.item} delay={(index % 2) * 100}>
                <span className={styles.num} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Icon className={styles.icon} aria-hidden="true" />
                <h3 className={styles.itemTitle}>{reason.title}</h3>
                <p className={styles.itemText}>{reason.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default WhyChooseUs;
