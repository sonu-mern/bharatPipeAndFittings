import { PiAnchor, PiBowlFood, PiBuildings, PiDrop, PiFlask, PiGasPump, PiLightning, PiPill } from "react-icons/pi";
import SectionHeading from "../SectionHeading/SectionHeading";
import Reveal from "../Reveal/Reveal";
import { useI18n } from "../../i18n/i18nContext";
import { rich } from "../../i18n/rich";
import styles from "./IndustriesSection.module.css";

// Text comes from industries.items.<key> in the locale files
const industries = [
  { key: "oilGas", icon: PiGasPump },
  { key: "chemical", icon: PiFlask },
  { key: "pharma", icon: PiPill },
  { key: "food", icon: PiBowlFood },
  { key: "water", icon: PiDrop },
  { key: "power", icon: PiLightning },
  { key: "marine", icon: PiAnchor },
  { key: "fabrication", icon: PiBuildings },
];

const IndustriesSection = () => {
  const { t } = useI18n();

  return (
    <section className="section" aria-labelledby="industries-title">
      <div className="container">
        <SectionHeading
          eyebrow={t("industries.eyebrow")}
          title={<span id="industries-title">{rich(t("industries.title"))}</span>}
          description={t("industries.description")}
        />
        <ul className={styles.grid}>
          {industries.map(({ key, icon: Icon }, index) => {
            const item = t(`industries.items.${key}`);
            return (
              <Reveal as="li" key={key} className={styles.tile} delay={(index % 4) * 80}>
                <span className={styles.iconWrap}>
                  <Icon aria-hidden="true" />
                </span>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.text}>{item.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default IndustriesSection;
