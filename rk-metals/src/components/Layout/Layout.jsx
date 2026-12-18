import { Suspense, lazy } from "react";
import { Navigate, Outlet, useLocation, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import TopBar from "../TopBar/TopBar";
import Navbar from "../Navbar/Navbar";
import CtaBand from "../CtaBand/CtaBand";
import Footer from "../Footer/Footer";
import FloatingWhatsappButton from "../FloatingWhatsappButton/FloatingWhatsappButton";
import A11yPanel from "../A11y/A11yPanel";
import Loader from "../Loader/Loader";
import { useI18n } from "../../i18n/i18nContext";
import { DEFAULT_LANG, LANGUAGES, isPrefixLang, stripLang, withLang } from "../../i18n/languages";
import { constantValue } from "../../utils/constantValue";

const NotFound = lazy(() => import("../../pages/NotFound"));

// hreflang links so search engines can find every language version of a page
const LanguageAlternates = ({ pathname }) => {
  const { language } = useI18n();
  const base = stripLang(pathname);
  const url = (code) => `${constantValue.siteUrl}${withLang(base, code)}`;
  return (
    <Helmet>
      {LANGUAGES.map((l) => (
        <link key={l.code} rel="alternate" hrefLang={l.code} href={url(l.code)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={url(DEFAULT_LANG)} />
      <meta property="og:locale" content={language.ogLocale} />
    </Helmet>
  );
};

const Layout = () => {
  const { pathname, search, hash } = useLocation();
  const { lang: langParam } = useParams();
  const { t } = useI18n();

  // English has no prefix: "/en/about" -> "/about"
  if (langParam === DEFAULT_LANG) {
    return <Navigate to={`${pathname.replace(/^\/en(?=\/|$)/, "") || "/"}${search}${hash}`} replace />;
  }

  // "/xyz/..." where xyz is not a supported language
  const unknownLang = langParam !== undefined && !isPrefixLang(langParam);
  const showCta = stripLang(pathname) !== "/contact";

  return (
    <>
      <LanguageAlternates pathname={pathname} />
      {/* Skip link: hidden until focused (first Tab on every page, all screen sizes) */}
      <a href="#main" className="skip-link">
        {t("common.skipToMain")}
      </a>
      <TopBar />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<Loader />}>{unknownLang ? <NotFound /> : <Outlet />}</Suspense>
      </main>
      {showCta && <CtaBand />}
      <Footer />
      <aside aria-label={t("common.quickChat")}>
        <FloatingWhatsappButton />
      </aside>
      <A11yPanel />
    </>
  );
};

export default Layout;
