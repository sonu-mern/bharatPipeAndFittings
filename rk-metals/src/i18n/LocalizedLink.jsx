import { forwardRef } from "react";
import { Link as RouterLink, NavLink as RouterNavLink } from "react-router-dom";
import { useI18n } from "./i18nContext";

// Drop-in replacements for react-router's Link / NavLink that keep the current
// language prefix: <Link to="/about" /> becomes "/hi/about" on the Hindi site.
export const Link = forwardRef(function LocalizedLink({ to, ...props }, ref) {
  const { localePath } = useI18n();
  return <RouterLink ref={ref} to={localePath(to)} {...props} />;
});

export const NavLink = forwardRef(function LocalizedNavLink({ to, ...props }, ref) {
  const { localePath } = useI18n();
  return <RouterNavLink ref={ref} to={localePath(to)} {...props} />;
});
