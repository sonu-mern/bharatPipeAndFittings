import { useEffect, useState } from "react";
import { PiCaretLeft, PiCaretRight, PiImage, PiPause, PiPlay } from "react-icons/pi";
import { useA11y } from "../../a11y/a11yContext";
import { useI18n } from "../../i18n/i18nContext";
import { cx } from "../../utils/helperFunction";
import styles from "./ProductGallery.module.css";

const AUTOPLAY_MS = 4500;

// Main image with thumbnails. Auto-advances when there is more than one image;
// pauses on hover / focus, with the pause button, or with reduced motion.
const ProductGallery = ({ images = [], name }) => {
  const { reduceMotion } = useA11y();
  const { t } = useI18n();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [failed, setFailed] = useState({});
  const count = images.length;
  const canAutoplay = count > 1 && !reduceMotion;

  useEffect(() => setCurrent(0), [images]);

  useEffect(() => {
    if (!canAutoplay || paused || userPaused) return undefined;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [count, paused, userPaused, canAutoplay]);

  if (count === 0) {
    return (
      <div className={styles.placeholder}>
        <PiImage aria-hidden="true" />
        <span>{t("gallery.comingSoon")}</span>
      </div>
    );
  }

  const prev = () => setCurrent((c) => (c - 1 + count) % count);
  const next = () => setCurrent((c) => (c + 1) % count);

  return (
    <div
      className={styles.gallery}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={styles.main}>
        {images.map((src, index) =>
          failed[index] ? (
            <div key={src} className={cx(styles.placeholder, styles.slide, index === current && styles.active)}>
              <PiImage aria-hidden="true" />
              <span>{name}</span>
            </div>
          ) : (
            <img
              key={src}
              src={src}
              alt={index === current ? t("gallery.imageOf", { name, n: index + 1, total: count }) : ""}
              aria-hidden={index !== current}
              className={cx(styles.slide, index === current && styles.active)}
              loading={index === 0 ? "eager" : "lazy"}
              onError={() => setFailed((f) => ({ ...f, [index]: true }))}
            />
          )
        )}
        <span className={styles.corner} aria-hidden="true" />
        {canAutoplay && (
          <button
            type="button"
            className={styles.playToggle}
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? t("gallery.play") : t("gallery.pause")}
          >
            {userPaused ? <PiPlay aria-hidden="true" /> : <PiPause aria-hidden="true" />}
          </button>
        )}
        {count > 1 && (
          <>
            <button type="button" className={cx(styles.arrow, styles.prev)} onClick={prev} aria-label={t("gallery.previous")}>
              <PiCaretLeft aria-hidden="true" />
            </button>
            <button type="button" className={cx(styles.arrow, styles.next)} onClick={next} aria-label={t("gallery.next")}>
              <PiCaretRight aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className={styles.thumbs}>
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              className={cx(styles.thumb, index === current && styles.thumbActive)}
              onClick={() => setCurrent(index)}
              aria-label={t("gallery.show", { n: index + 1 })}
              aria-current={index === current ? "true" : undefined}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
