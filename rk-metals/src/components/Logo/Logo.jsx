import { useId } from "react";
import { constantValue } from "../../utils/constantValue";
import { cx } from "../../utils/helperFunction";
import styles from "./Logo.module.css";

// Gold ring monogram inspired by the business card.
// To use the client's original logo file instead, swap <LogoMark /> for an <img>.
export const LogoMark = ({ className, title }) => {
  const id = `rkg${useId().replace(/:/g, "")}`;
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f6e08f" />
          <stop offset="0.45" stopColor="#d4a64a" />
          <stop offset="0.75" stopColor="#a87a26" />
          <stop offset="1" stopColor="#e9c873" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="#0b0b0c" />
      <circle cx="32" cy="32" r="29.2" fill="none" stroke={`url(#${id})`} strokeWidth="1.6" />
      <circle cx="32" cy="32" r="25.4" fill="none" stroke={`url(#${id})`} strokeWidth="0.6" opacity="0.55" />
      <g fill="none" stroke={`url(#${id})`} strokeWidth="2.6" strokeLinecap="square">
        <path d="M17.5 20v24" />
        <path d="M17.5 20h7.5a6 6 0 0 1 0 12h-7.5" />
        <path d="M23.5 32l7 12" />
        <path d="M35.5 20v24" />
        <path d="M46.5 20l-10.5 12.5" />
        <path d="M39.6 28.2l7.4 15.8" />
      </g>
    </svg>
  );
};

const Logo = ({ compact = false, className }) => (
  <span className={cx(styles.logo, className)}>
    <LogoMark className={styles.mark} />
    {/* Brand lockup stays in English on every language version */}
    {!compact && (
      <span className={styles.text} lang="en">
        <span className={styles.name}>{constantValue.companyName}</span>
        <span className={styles.tag}>{constantValue.tagline}</span>
      </span>
    )}
  </span>
);

export default Logo;
