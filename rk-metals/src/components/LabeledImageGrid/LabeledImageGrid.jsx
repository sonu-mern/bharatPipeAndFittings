import { PiArrowUpRight } from "react-icons/pi";
import { Link } from "../../i18n/LocalizedLink";
import styles from "./LabeledImageGrid.module.css";

// Grid of image cards with a label. Items with `to` become links.
const LabeledImageGrid = ({ items = [] }) => {
  if (items.length === 0) return null;

  return (
    <ul className={styles.grid}>
      {items.map((item) => {
        const content = (
          <>
            <span className={styles.media}>
              {item.image && <img src={item.image} alt="" loading="lazy" />}
            </span>
            <span className={styles.label}>
              {item.label}
              {item.to && <PiArrowUpRight aria-hidden="true" />}
            </span>
          </>
        );
        return (
          <li key={item.label}>
            {item.to ? (
              <Link to={item.to} className={`${styles.card} ${styles.link}`}>
                {content}
              </Link>
            ) : (
              <div className={styles.card}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default LabeledImageGrid;
