import { useCallback, useState } from "react";
import {
  PiArrowRight,
  PiCaretLeft,
  PiCaretRight,
  PiPause,
  PiPhoneCall,
  PiPlay,
  PiWhatsappLogo,
} from "react-icons/pi";
import { Diamonds, Stripes } from "../Decor/Decor";
import NewTabHint from "../A11y/NewTabHint";
import { useA11y } from "../../a11y/a11yContext";
import { useI18n } from "../../i18n/i18nContext";
import { Link } from "../../i18n/LocalizedLink";
import { rich } from "../../i18n/rich";
import { constantValue } from "../../utils/constantValue";
import { img } from "../../utils/loadImages";
import { cx, telLink, whatsappLink } from "../../utils/helperFunction";
import styles from "./HeroSlider.module.css";

const SLIDE_DURATION = 6500; // ms
const MIN_SWIPE = 50; // px

// Slide text lives in the locale files under hero.slides.<id>
const slides = [
  { id: "pipes", to: "/product/pipes-tubes", image: img("pipes-cover") },
  { id: "fittings", to: "/product/flanges", image: img("forged-cover") },
  { id: "valves", to: "/product/valves-instrumentation", image: img("valves-cover") },
  { id: "scrap", whatsapp: "whatsapp.scrap", image: img("scrap-art") },
];

const pad = (n) => String(n).padStart(2, "0");

const HeroSlider = () => {
  const { t } = useI18n();
  const [current, setCurrent] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  // OS "reduce motion" or the "Pause animations" accessibility option disables autoplay
  const { reduceMotion: reducedMotion } = useA11y();
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchEndX, setTouchEndX] = useState(null);

  const autoplay = !reducedMotion && !userPaused;
  const paused = hoverPaused || userPaused;

  const goTo = useCallback((index) => {
    setCurrent((index + slides.length) % slides.length);
  }, []);
  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), []);

  const onTouchEnd = () => {
    if (touchStartX !== null && touchEndX !== null) {
      const distance = touchStartX - touchEndX;
      if (Math.abs(distance) > MIN_SWIPE) {
        if (distance > 0) next();
        else prev();
      }
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  const slide = slides[current];
  const copy = t(`hero.slides.${slide.id}`);
  const [primaryPhone] = constantValue.phones;

  return (
    <section
      className={cx(styles.hero, paused && styles.paused, !autoplay && styles.static)}
      aria-roledescription="carousel"
      aria-label={t("hero.region")}
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={() => setHoverPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHoverPaused(false);
      }}
      onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
      onTouchMove={(e) => setTouchEndX(e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.grid} />
        <div className={styles.glow} />
        <Diamonds className={styles.diamonds} />
        <Stripes className={styles.stripes} />
      </div>

      <div className={`container ${styles.inner}`}>
        {/* Announce slide changes only when the visitor is in control (not while auto-rotating) */}
        <div aria-live={autoplay && !paused ? "off" : "polite"}>
          <div
            key={slide.id}
            className={styles.copy}
            role="group"
            aria-roledescription="slide"
            aria-label={t("hero.slideLabel", { n: current + 1, total: slides.length, title: copy.tab })}
          >
            <h1 className={styles.kicker}>{t("hero.kicker")}</h1>
            <p className={styles.title}>{rich(copy.title)}</p>
            <ul className={styles.meta} aria-label={t("hero.highlights")}>
              {copy.meta.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={styles.description}>{copy.description}</p>
            <div className={styles.actions}>
              {slide.to ? (
                <Link to={slide.to} className="btn btn-gold">
                  {copy.cta} <PiArrowRight aria-hidden="true" />
                </Link>
              ) : (
                <a
                  href={whatsappLink(t(slide.whatsapp))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  <PiWhatsappLogo aria-hidden="true" /> {copy.cta}
                  <NewTabHint />
                </a>
              )}
              <a href={telLink(primaryPhone.number)} className="btn btn-outline">
                <PiPhoneCall aria-hidden="true" /> {primaryPhone.display}
              </a>
            </div>
          </div>
        </div>

        <div className={styles.visual}>
          <span className={styles.offset} aria-hidden="true" />
          <div className={styles.frame}>
            {slides.map((s, index) => (
              <img
                key={s.id}
                src={s.image}
                alt={index === current ? t(`hero.slides.${s.id}.imageAlt`) : ""}
                aria-hidden={index !== current}
                className={cx(styles.image, index === current && styles.imageActive)}
                loading={index === 0 ? "eager" : "lazy"}
                fetchpriority={index === 0 ? "high" : undefined}
              />
            ))}
          </div>
          <span className={cx(styles.corner, styles.cornerTL)} aria-hidden="true" />
          <span className={cx(styles.corner, styles.cornerBR)} aria-hidden="true" />
          <p key={`badge-${slide.id}`} className={styles.badge}>
            <span className={styles.badgeLabel}>{t("hero.featured")}</span>
            {copy.badge}
          </p>
        </div>
      </div>

      <div className={`container ${styles.controls}`}>
        <p className={styles.counter} aria-hidden="true">
          <strong>{pad(current + 1)}</strong> / {pad(slides.length)}
        </p>
        <div className={styles.navBtns}>
          <button type="button" className={styles.navBtn} onClick={prev} aria-label={t("hero.previous")}>
            <PiCaretLeft aria-hidden="true" />
          </button>
          <button type="button" className={styles.navBtn} onClick={next} aria-label={t("hero.next")}>
            <PiCaretRight aria-hidden="true" />
          </button>
          {!reducedMotion && (
            <button
              type="button"
              className={styles.navBtn}
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? t("hero.play") : t("hero.pause")}
            >
              {userPaused ? <PiPlay aria-hidden="true" /> : <PiPause aria-hidden="true" />}
            </button>
          )}
        </div>
        <div className={styles.tabs}>
          {slides.map((s, index) => {
            const tab = t(`hero.slides.${s.id}.tab`);
            return (
              <button
                key={s.id}
                type="button"
                className={cx(styles.tab, index === current && styles.tabActive)}
                onClick={() => goTo(index)}
                aria-label={t("hero.tabLabel", { num: pad(index + 1), title: tab, n: index + 1, total: slides.length })}
                aria-current={index === current ? "true" : undefined}
              >
                <span className={styles.tabBar}>
                  <span
                    key={index === current ? `fill-${current}` : `idle-${index}`}
                    className={styles.tabFill}
                    style={{ "--duration": `${SLIDE_DURATION}ms` }}
                    onAnimationEnd={index === current && autoplay ? next : undefined}
                  />
                </span>
                <span className={styles.tabNum}>{pad(index + 1)}</span>
                <span className={styles.tabTitle}>{tab}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
