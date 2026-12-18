import { constantValue } from "./constantValue";

// Join class names, skipping falsy values: cx("a", cond && "b")
export const cx = (...classes) => classes.filter(Boolean).join(" ");

// "Pipes & Tubes" -> "pipes-tubes", "SS 304 / 304L" -> "ss-304-304l"
export const slugify = (text = "") =>
  text
    .toString()
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// True when an object has an empty-string key (bad table data)
export const hasEmptyKey = (obj) => {
  if (typeof obj !== "object" || obj === null) return false;
  return Object.keys(obj).some((key) => key.trim() === "");
};

export const telLink = (digits = constantValue.phones[0].number) => `tel:+${digits}`;

export const mailLink = (subject = "", body = "") => {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${constantValue.companyEmail}${query ? `?${query}` : ""}`;
};

export const whatsappLink = (message = constantValue.whatsAppMessage) =>
  `https://wa.me/${constantValue.whatsappNumber}?text=${encodeURIComponent(message)}`;

// "2026-11" -> "November 2026" / "नवंबर 2026" (always Western digits)
export const formatMonthYear = (isoMonth, locale = "en-IN") => {
  const [year, month] = String(isoMonth).split("-").map(Number);
  if (!year || !month) return isoMonth;
  return new Intl.DateTimeFormat(`${locale}-u-nu-latn`, { month: "long", year: "numeric" }).format(
    new Date(year, month - 1, 1)
  );
};

// Strip HTML tags (used for meta descriptions)
export const stripHtml = (html = "") =>
  html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

// True when the OS asks for reduced motion or the visitor chose "Pause animations"
export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  (document.documentElement.getAttribute("data-a11y-motion") === "off" ||
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches));
