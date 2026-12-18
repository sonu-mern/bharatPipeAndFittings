import { Helmet } from "react-helmet-async";
import PageHero from "../components/PageHero/PageHero";
import { useI18n } from "../i18n/i18nContext";
import { Link } from "../i18n/LocalizedLink";
import { withLang } from "../i18n/languages";
import styles from "./SitemapPage.module.css";

const SitemapPage = () => {
  const { t, products, languages, localeUrl } = useI18n();
  const toLinks = (list) => list.map((p) => ({ label: p.productShortName, to: `/product/${p.slug}` }));

  const groups = [
    {
      id: "main",
      links: [
        { label: t("common.home"), to: "/" },
        { label: t("sitemap.aboutUs"), to: "/about" },
        { label: t("common.products"), to: "/#products" },
        { label: t("sitemap.contactUs"), to: "/contact" },
      ],
    },
    { id: "products", links: toLinks(products.main) },
    { id: "grades", links: toLinks(products.grades) },
    {
      id: "help",
      links: [
        { label: t("a11y.statement"), to: "/accessibility" },
        { label: t("a11y.screenReader"), to: "/accessibility#screen-readers" },
        { label: t("a11y.sitemap"), to: "/sitemap" },
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>{t("sitemap.title")}</title>
        <meta name="description" content={t("sitemap.metaDescription")} />
        <link rel="canonical" href={localeUrl("/sitemap")} />
      </Helmet>

      <PageHero
        eyebrow={t("sitemap.eyebrow")}
        title={t("sitemap.heading")}
        subtitle={t("sitemap.subtitle")}
        breadcrumbs={[{ label: t("common.home"), to: "/" }, { label: t("sitemap.heading") }]}
      />

      <div className="section-tight">
        <div className={`container ${styles.grid}`}>
          {groups.map((group) => (
            <section key={group.id} className={styles.group} aria-labelledby={`sitemap-${group.id}`}>
              <h2 id={`sitemap-${group.id}`} className={styles.title}>
                {t(`sitemap.groups.${group.id}`)}
              </h2>
              <ul className={styles.list}>
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section className={styles.group} aria-labelledby="sitemap-languages">
            <h2 id="sitemap-languages" className={styles.title}>
              {t("lang.label")}
            </h2>
            <ul className={styles.list}>
              {languages.map((item) => (
                <li key={item.code}>
                  {/* Plain links on purpose: each language home page */}
                  <a href={withLang("/", item.code)} hrefLang={item.code} lang={item.code}>
                    {item.nativeName}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
};

export default SitemapPage;
