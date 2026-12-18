import { useId } from "react";

const useGradientId = () => `dg${useId().replace(/:/g, "")}`;

const GoldGradient = ({ id, x2 = 200, y2 = 200 }) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2} gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor="#f6e08f" />
      <stop offset="0.5" stopColor="#d4a64a" />
      <stop offset="1" stopColor="#8a6420" />
    </linearGradient>
  </defs>
);

// Overlapping gold diamond outlines (top-right of the business card)
export const Diamonds = ({ className, tone = "gold" }) => {
  const id = useGradientId();
  const stroke = tone === "dark" ? "rgba(11,11,12,0.55)" : `url(#${id})`;
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      {tone !== "dark" && <GoldGradient id={id} />}
      <g stroke={stroke} strokeWidth="1.4">
        <rect x="62" y="18" width="62" height="62" transform="rotate(45 93 49)" />
        <rect x="98" y="54" width="62" height="62" transform="rotate(45 129 85)" />
        <rect x="56" y="96" width="74" height="74" transform="rotate(45 93 133)" />
      </g>
    </svg>
  );
};

// Slanted gold bars (bottom-left of the business card)
export const Stripes = ({ className, tone = "gold" }) => {
  const id = useGradientId();
  const fill = tone === "dark" ? "rgba(11,11,12,0.85)" : `url(#${id})`;
  return (
    <svg className={className} viewBox="0 0 120 240" aria-hidden="true">
      {tone !== "dark" && <GoldGradient id={id} x2={120} y2={240} />}
      <polygon points="0,96 44,0 70,0 0,152" fill={fill} />
      <polygon points="0,196 90,0 116,0 0,240" fill={fill} opacity="0.75" />
    </svg>
  );
};
