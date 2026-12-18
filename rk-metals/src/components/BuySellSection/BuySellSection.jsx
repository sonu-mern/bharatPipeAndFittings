import { PiArrowRight, PiCheck, PiPackage, PiRecycle, PiWhatsappLogo } from "react-icons/pi";
import SectionHeading from "../SectionHeading/SectionHeading";
import Reveal from "../Reveal/Reveal";
import NewTabHint from "../A11y/NewTabHint";
import { useI18n } from "../../i18n/i18nContext";
import { Link } from "../../i18n/LocalizedLink";
import { rich } from "../../i18n/rich";
import { whatsappLink } from "../../utils/helperFunction";
import styles from "./BuySellSection.module.css";

const BuySellSection = () => {
  const { t } = useI18n();

  return (
    <section className="section" aria-labelledby="buy-sell-title">
      <div className="container">
        <SectionHeading
          eyebrow={t("buySell.eyebrow")}
          align="center"
          title={<span id="buy-sell-title">{rich(t("buySell.title"))}</span>}
          description={t("buySell.description")}
        />

        <div className={styles.panels}>
          <Reveal className={styles.panel}>
            <span className={styles.badge}>{t("buySell.sellBadge")}</span>
            <PiPackage className={styles.icon} aria-hidden="true" />
            <h3 className={styles.title}>{t("buySell.sellTitle")}</h3>
            <ul className={styles.list}>
              {t("buySell.sellItems").map((item) => (
                <li key={item}>
                  <PiCheck aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
            <Link to="/#products" className="btn btn-outline">
              {t("buySell.browse")} <PiArrowRight aria-hidden="true" />
            </Link>
          </Reveal>

          <div className={styles.amp} aria-hidden="true">
            &amp;
          </div>

          <Reveal className={`${styles.panel} ${styles.panelGold}`} delay={120}>
            <span className={styles.badge}>{t("buySell.buyBadge")}</span>
            <PiRecycle className={styles.icon} aria-hidden="true" />
            <h3 className={styles.title}>{t("buySell.buyTitle")}</h3>
            <ul className={styles.list}>
              {t("buySell.buyItems").map((item) => (
                <li key={item}>
                  <PiCheck aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink(t("whatsapp.scrap"))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark btn-whatsapp"
            >
              <PiWhatsappLogo aria-hidden="true" /> {t("buySell.sellScrap")}
              <NewTabHint />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default BuySellSection;
