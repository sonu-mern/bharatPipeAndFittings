import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  PiArrowRight,
  PiCaretDown,
  PiList,
  PiPhoneCall,
  PiRecycle,
  PiWhatsappLogo,
  PiX,
} from "react-icons/pi";
import Logo from "../Logo/Logo";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import A11yButton from "../A11y/A11yButton";
import NewTabHint from "../A11y/NewTabHint";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import useFocusTrap from "../../a11y/useFocusTrap";
import { useI18n } from "../../i18n/i18nContext";
import { Link, NavLink } from "../../i18n/LocalizedLink";
import { stripLang } from "../../i18n/languages";
import { constantValue } from "../../utils/constantValue";
import { getProductIcon } from "../../utils/icons";
import { cx, telLink, whatsappLink } from "../../utils/helperFunction";
import styles from "./Navbar.module.css";

const SCRAP_PATH = "/product/stainless-steel-scrap";

const Navbar = () => {
  const location = useLocation();
  const { t, products } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerProductsOpen, setDrawerProductsOpen] = useState(false);

  const closeTimer = useRef(null);
  const openedByHover = useRef(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const wasDrawerOpen = useRef(false);

  useFocusTrap(drawerRef, drawerOpen);

  const path = stripLang(location.pathname);
  const isProductRoute = path.startsWith("/product/") && path !== SCRAP_PATH;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route (or language) changes
  useEffect(() => {
    setMegaOpen(false);
    setDrawerOpen(false);
    setDrawerProductsOpen(false);
  }, [location.pathname, location.hash]);

  // Drawer: lock body scroll, move focus, close on Escape
  useEffect(() => {
    document.body.classList.toggle("no-scroll", drawerOpen);
    if (drawerOpen) {
      closeButtonRef.current?.focus();
    } else if (wasDrawerOpen.current) {
      menuButtonRef.current?.focus();
    }
    wasDrawerOpen.current = drawerOpen;
    return () => document.body.classList.remove("no-scroll");
  }, [drawerOpen]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setMegaOpen(false);
      setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const openMegaOnHover = () => {
    clearTimeout(closeTimer.current);
    if (!megaOpen) openedByHover.current = true;
    setMegaOpen(true);
  };

  const scheduleMegaClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      openedByHover.current = false;
      setMegaOpen(false);
    }, 180);
  };

  const onMegaButtonClick = () => {
    // A click right after hover-open keeps the panel open instead of toggling it shut
    if (openedByHover.current && megaOpen) {
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setMegaOpen((open) => !open);
  };

  const onMegaBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setMegaOpen(false);
  };

  const navClass = ({ isActive }) => cx(styles.link, isActive && styles.active);
  const drawerClass = ({ isActive }) => cx(styles.drawerLink, isActive && styles.drawerActive);
  const [primaryPhone] = constantValue.phones;

  return (
    <>
      <header className={cx(styles.header, scrolled && styles.scrolled)}>
        <div className={`container ${styles.bar}`}>
          <Link to="/" className={styles.brand} aria-label={t("nav.homeLink")}>
            <Logo />
          </Link>

          <nav className={styles.nav} aria-label={t("nav.main")}>
            <NavLink to="/" end className={navClass}>
              {t("nav.home")}
            </NavLink>
            <NavLink to="/about" className={navClass}>
              {t("nav.about")}
            </NavLink>

            <div
              className={styles.megaWrap}
              onMouseEnter={openMegaOnHover}
              onMouseLeave={scheduleMegaClose}
              onBlur={onMegaBlur}
            >
              <button
                type="button"
                className={cx(styles.link, isProductRoute && styles.active)}
                aria-expanded={megaOpen}
                aria-controls="mega-products"
                onClick={onMegaButtonClick}
              >
                {t("nav.products")}
                <PiCaretDown className={cx(styles.caret, megaOpen && styles.caretOpen)} aria-hidden="true" />
              </button>

              <div id="mega-products" className={cx(styles.mega, megaOpen && styles.megaOpen)}>
                <div className={styles.megaCol}>
                  <p className={styles.megaTitle}>{t("common.productRange")}</p>
                  <ul className={styles.megaGrid}>
                    {products.main
                      .filter((p) => p.slug !== "stainless-steel-scrap")
                      .map((product) => {
                        const Icon = getProductIcon(product.icon);
                        return (
                          <li key={product.slug}>
                            <Link to={`/product/${product.slug}`} className={styles.megaItem}>
                              <span className={styles.megaIcon}>
                                <Icon aria-hidden="true" />
                              </span>
                              <span>
                                <span className={styles.megaName}>{product.productShortName}</span>
                                <span className={styles.megaLine}>{product.cardLine}</span>
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                  </ul>
                  <Link to="/#products" className={styles.megaAll}>
                    {t("common.viewAllProducts")} <PiArrowRight aria-hidden="true" />
                  </Link>
                </div>

                <div className={styles.megaCol}>
                  <p className={styles.megaTitle}>{t("common.grades")}</p>
                  <ul className={styles.megaList}>
                    {products.grades.map((grade) => (
                      <li key={grade.slug}>
                        <Link to={`/product/${grade.slug}`} className={styles.megaGrade}>
                          <span className={styles.megaGradeName}>{grade.productShortName}</span>
                          <span className={styles.megaLine}>{grade.tagline}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link to={SCRAP_PATH} className={styles.megaCta}>
                  <PiRecycle className={styles.megaCtaIcon} aria-hidden="true" />
                  <span className={styles.megaCtaTitle}>{t("nav.scrapTitle")}</span>
                  <span className={styles.megaCtaText}>{t("nav.scrapText")}</span>
                  <span className={styles.megaCtaLink}>
                    {t("nav.scrapLink")} <PiArrowRight aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>

            <NavLink to={SCRAP_PATH} className={navClass}>
              {t("nav.sellScrap")}
            </NavLink>
            {constantValue.catalogUrl && (
              <a href={constantValue.catalogUrl} className={styles.link} target="_blank" rel="noopener noreferrer">
                {t("nav.catalogue")}
                <NewTabHint />
              </a>
            )}
            <NavLink to="/contact" className={navClass}>
              {t("nav.contact")}
            </NavLink>
          </nav>

          <div className={styles.actions}>
            <A11yButton />
            <ThemeToggle className={styles.themeBtn} />
            <a
              href={telLink(primaryPhone.number)}
              className={cx(styles.iconBtn, styles.callBtn)}
              aria-label={t("common.call", { phone: primaryPhone.display })}
            >
              <PiPhoneCall aria-hidden="true" />
            </a>
            <Link to="/contact" className={`btn btn-gold ${styles.quoteBtn}`}>
              {t("nav.getQuote")}
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              className={styles.menuBtn}
              aria-label={t("nav.openMenu")}
              aria-expanded={drawerOpen}
              aria-controls="mobile-menu"
              onClick={() => setDrawerOpen(true)}
            >
              <PiList aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer lives outside the header: the header's backdrop-filter
          would otherwise become the containing block for position: fixed */}
      <div
        className={cx(styles.backdrop, drawerOpen && styles.backdropOpen)}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <div
        id="mobile-menu"
        ref={drawerRef}
        className={cx(styles.drawer, drawerOpen && styles.drawerOpen)}
        role="dialog"
        aria-modal="true"
        aria-label={t("nav.menu")}
        aria-hidden={!drawerOpen}
      >
        <div className={styles.drawerHead}>
          <Logo />
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.menuBtn}
            aria-label={t("nav.closeMenu")}
            onClick={() => setDrawerOpen(false)}
          >
            <PiX aria-hidden="true" />
          </button>
        </div>

        <nav className={styles.drawerNav} aria-label={t("nav.mobile")}>
          <NavLink to="/" end className={drawerClass}>
            {t("nav.home")}
          </NavLink>
          <NavLink to="/about" className={drawerClass}>
            {t("nav.about")}
          </NavLink>
          <button
            type="button"
            className={cx(styles.drawerLink, isProductRoute && styles.drawerActive)}
            aria-expanded={drawerProductsOpen}
            aria-controls="drawer-products"
            onClick={() => setDrawerProductsOpen((open) => !open)}
          >
            {t("nav.products")}
            <PiCaretDown className={cx(styles.caret, drawerProductsOpen && styles.caretOpen)} aria-hidden="true" />
          </button>
          <div id="drawer-products" className={styles.drawerSub} hidden={!drawerProductsOpen}>
            {[...products.main, ...products.grades].map((product) => (
              <Link key={product.slug} to={`/product/${product.slug}`} className={styles.drawerSubLink}>
                {product.productShortName}
              </Link>
            ))}
            <Link to="/#products" className={styles.drawerSubLink}>
              {t("common.viewAllProducts")}
            </Link>
          </div>
          <NavLink to={SCRAP_PATH} className={drawerClass}>
            {t("nav.sellScrap")}
          </NavLink>
          {constantValue.catalogUrl && (
            <a href={constantValue.catalogUrl} className={styles.drawerLink} target="_blank" rel="noopener noreferrer">
              {t("nav.catalogue")}
              <NewTabHint />
            </a>
          )}
          <NavLink to="/contact" className={drawerClass}>
            {t("nav.contact")}
          </NavLink>
        </nav>

        <div className={styles.drawerFoot}>
          <LanguageSwitcher variant="inline" className={styles.drawerLanguage} />
          {constantValue.phones.map((phone) => (
            <a key={phone.number} href={telLink(phone.number)} className="btn btn-outline">
              <PiPhoneCall aria-hidden="true" /> {phone.display}
            </a>
          ))}
          <a
            href={whatsappLink(t("whatsapp.general"))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            <PiWhatsappLogo aria-hidden="true" /> {t("nav.whatsappUs")}
            <NewTabHint />
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
