import { cx } from "../../utils/helperFunction";
import Reveal from "../Reveal/Reveal";
import styles from "./SectionHeading.module.css";

const SectionHeading = ({ eyebrow, title, description, align = "left", as: Heading = "h2", className }) => (
  <Reveal className={cx(styles.heading, align === "center" && styles.center, className)}>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <Heading className={styles.title}>{title}</Heading>
    {description && <p className={styles.description}>{description}</p>}
  </Reveal>
);

export default SectionHeading;
