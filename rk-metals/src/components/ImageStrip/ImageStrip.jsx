import { useCallback, useEffect, useRef, useState } from "react";
import { PiCaretLeft, PiCaretRight } from "react-icons/pi";
import { useI18n } from "../../i18n/i18nContext";
import styles from "./ImageStrip.module.css";

// Horizontal, swipeable image row with arrow buttons (replaces the old Swiper carousel)
const ImageStrip = ({ images = [], alt = "" }) => {
  const { t } = useI18n();
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [images, updateArrows]);

  if (images.length === 0) return null;

  const scrollBy = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className={styles.wrap}>
      {/* When it overflows, the strip is focusable so keyboard users can scroll it with arrow keys */}
      <ul
        ref={trackRef}
        className={styles.track}
        onScroll={updateArrows}
        tabIndex={canPrev || canNext ? 0 : undefined}
        aria-label={canPrev || canNext ? t("gallery.stripLabel", { name: alt || t("gallery.defaultName") }) : undefined}
      >
        {images.map((src, index) => (
          <li key={`${src}-${index}`} className={styles.item}>
            <img
              src={src}
              alt={alt ? t("gallery.stripImage", { name: alt, n: index + 1 }) : ""}
              loading="lazy"
              onLoad={updateArrows}
            />
          </li>
        ))}
      </ul>
      {(canPrev || canNext) && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => scrollBy(-1)}
            disabled={!canPrev}
            aria-label={t("gallery.scrollLeft")}
          >
            <PiCaretLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => scrollBy(1)}
            disabled={!canNext}
            aria-label={t("gallery.scrollRight")}
          >
            <PiCaretRight aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageStrip;
