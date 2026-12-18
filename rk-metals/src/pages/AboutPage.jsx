import { Helmet } from "react-helmet-async";
import {
  PiChatCircleDots,
  PiCurrencyInr,
  PiFileText,
  PiHandshake,
  PiLightning,
  PiRecycle,
  PiScales,
  PiSealCheck,
  PiTruck,
} from "react-icons/pi";
import PageHero from "../components/PageHero/PageHero";
import SectionHeading from "../components/SectionHeading/SectionHeading";
import Reveal from "../components/Reveal/Reveal";
import Achievements from "../components/Achievements/Achievements";
import { useI18n } from "../i18n/i18nContext";
import { rich } from "../i18n/rich";
import { img } from "../utils/loadImages";
import styles from "./AboutPage.module.css";

// Text comes from about.steps.<key> and about.values.<key> in the locale files
const steps = [
  { key: "share", icon: PiChatCircleDots },
  { key: "quote", icon: PiFileText },
  { key: "weigh", icon: PiScales },
  { key: "deliver", icon: PiTruck },
];

const values = [
  { key: "integrity", icon: PiScales },
  { key: "genuine", icon: PiSealCheck },
  { key: "fast", icon: PiLightning },
  { key: "fair", icon: PiCurrencyInr },
  { key: "relationships", icon: PiHandshake },
  { key: "recycling", icon: PiRecycle },
];

const AboutPage = () => {
  const { t, localeUrl } = useI18n();

  return (
    <>
      <Helmet>
        <title>{t("about.title")}</title>
        <meta name="description" content={t("about.metaDescription")} />
        <link rel="canonical" href={localeUrl("/about")} />
      </Helmet>

      <PageHero
        eyebrow={t("about.eyebrow")}
        title={t("about.heading")}
        subtitle={t("about.subtitle")}
        image={img("about-steel")}
        breadcrumbs={[{ label: t("common.home"), to: "/" }, { label: t("about.breadcrumb") }]}
      />

      <section className="section" aria-labelledby="story-title">
        <div className={`container ${styles.story}`}>
          <Reveal className={styles.storyText}>
            <span className="eyebrow">{t("about.storyEyebrow")}</span>
            <h2 id="story-title" className={styles.title}>
              {rich(t("about.storyTitle"))}
            </h2>
            {t("about.story").map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal className={styles.collage} delay={120} aria-hidden="true">
            <img src={img("pipes-cover")} alt="" className={styles.collageMain} loading="lazy" />
            <img src={img("flanges-cover")} alt="" className={styles.collageTop} loading="lazy" />
            <img src={img("forged-cover")} alt="" className={styles.collageBottom} loading="lazy" />
            <span className={styles.collageBadge}>
              <strong>304 &amp; 316</strong>
              {t("about.badge")}
            </span>
          </Reveal>
        </div>
      </section>

      <section className={`section-tight ${styles.missionWrap}`} aria-label={t("about.missionRegion")}>
        <div className={`container ${styles.mission}`}>
          <Reveal className={styles.missionCard}>
            <span className="eyebrow">{t("about.missionEyebrow")}</span>
            <p className={styles.missionText}>{t("about.missionText")}</p>
          </Reveal>
          <Reveal className={`${styles.missionCard} ${styles.missionGold}`} delay={120}>
            <span className={styles.missionLabel}>{t("about.promiseLabel")}</span>
            <p className={styles.missionText}>{t("about.promiseText")}</p>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="process-title">
        <div className="container">
          <SectionHeading
            eyebrow={t("about.processEyebrow")}
            align="center"
            title={<span id="process-title">{rich(t("about.processTitle"))}</span>}
          />
          <ol className={styles.steps}>
            {steps.map(({ key, icon: Icon }, index) => {
              const step = t(`about.steps.${key}`);
              return (
                <Reveal as="li" key={key} className={styles.step} delay={index * 100}>
                  <span className={styles.stepNum}>{String(index + 1).padStart(2, "0")}</span>
                  <Icon className={styles.stepIcon} aria-hidden="true" />
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.text}</p>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      <Achievements heading={t("about.statsHeading")} />

      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <SectionHeading
            eyebrow={t("about.valuesEyebrow")}
            title={<span id="values-title">{rich(t("about.valuesTitle"))}</span>}
          />
          <ul className={styles.values}>
            {values.map(({ key, icon: Icon }, index) => {
              const value = t(`about.values.${key}`);
              return (
                <Reveal as="li" key={key} className={styles.value} delay={(index % 3) * 90}>
                  <Icon className={styles.valueIcon} aria-hidden="true" />
                  <div>
                    <h3 className={styles.valueTitle}>{value.title}</h3>
                    <p className={styles.valueText}>{value.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
