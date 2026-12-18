import { useState } from "react";
import { PiPause, PiPlay } from "react-icons/pi";
import { useA11y } from "../../a11y/a11yContext";
import { useI18n } from "../../i18n/i18nContext";
import { cx } from "../../utils/helperFunction";
import styles from "./Marquee.module.css";

// Infinite scrolling ticker. The second copy is decorative (aria-hidden).
// A visible pause button satisfies WCAG 2.2.2 for keyboard and touch users.
const Marquee = ({ items, variant = "gold", speed = 38, label }) => {
  const { reduceMotion } = useA11y();
  const { t } = useI18n();
  const [paused, setPaused] = useState(false);
  const stopped = paused || reduceMotion;

  const renderItems = (hidden) => (
    <ul className={styles.group} aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className={styles.item}>
          <span className={styles.sep} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cx(styles.marquee, styles[variant], stopped && styles.stopped)}
      aria-label={label}
      role={label ? "region" : undefined}
    >
      <div className={styles.viewport}>
        <div className={styles.track} style={{ "--speed": `${speed}s` }}>
          {renderItems(false)}
          {renderItems(true)}
        </div>
      </div>
      {!reduceMotion && (
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={t(paused ? "marquee.play" : "marquee.pause", { label: label || "" }).trim()}
        >
          {paused ? <PiPlay aria-hidden="true" /> : <PiPause aria-hidden="true" />}
        </button>
      )}
    </div>
  );
};

export default Marquee;
