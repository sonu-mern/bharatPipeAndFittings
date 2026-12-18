import { useEffect, useRef, useState } from "react";
import { constantValue } from "../../utils/constantValue";
import { prefersReducedMotion } from "../../utils/helperFunction";
import { Diamonds } from "../Decor/Decor";
import { useI18n } from "../../i18n/i18nContext";
import styles from "./Achievements.module.css";

const useCountUp = (target, start, duration = 1800) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return undefined;
    if (prefersReducedMotion()) {
      setValue(target);
      return undefined;
    }
    let frame;
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, start, duration]);

  return value;
};

const Stat = ({ value, suffix, label, start }) => {
  const count = useCountUp(value, start);
  return (
    <li className={styles.stat}>
      <span className={styles.value} aria-hidden="true">
        {count.toLocaleString("en-IN")}
        <span className={styles.suffix}>{suffix}</span>
      </span>
      <span className="sr-only">
        {value.toLocaleString("en-IN")}
        {suffix}
      </span>
      <span className={styles.label}>{label}</span>
    </li>
  );
};

const Achievements = ({ heading, stats = constantValue.stats }) => {
  const { t } = useI18n();
  const ref = useRef(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (!("IntersectionObserver" in window)) {
      setStart(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.section} ref={ref} aria-labelledby="stats-title">
      <Diamonds className={styles.diamonds} />
      <div className="container">
        <h2 id="stats-title" className={styles.heading}>
          <span className="eyebrow">{t("stats.eyebrow")}</span>
          <span className={styles.headingText}>{heading || t("stats.heading")}</span>
        </h2>
        <ul className={styles.grid}>
          {stats.map((stat) => (
            <Stat
              key={stat.key || stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.key ? t(`stats.labels.${stat.key}`) : stat.label}
              start={start}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Achievements;
