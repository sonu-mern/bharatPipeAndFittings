import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { PiArrowRight, PiCheckCircle, PiWhatsappLogo } from "react-icons/pi";
import PageHero from "../components/PageHero/PageHero";
import ProductGallery from "../components/ProductGallery/ProductGallery";
import SpecTable from "../components/SpecTable/SpecTable";
import ImageStrip from "../components/ImageStrip/ImageStrip";
import LabeledImageGrid from "../components/LabeledImageGrid/LabeledImageGrid";
import Reveal from "../components/Reveal/Reveal";
import NewTabHint from "../components/A11y/NewTabHint";
import { QuickContact, SidebarList } from "../components/ProductSidebar/ProductSidebar";
import { useI18n } from "../i18n/i18nContext";
import { Link } from "../i18n/LocalizedLink";
import { constantValue } from "../utils/constantValue";
import { stripHtml, whatsappLink } from "../utils/helperFunction";
import NotFound from "./NotFound";
import styles from "./ProductPage.module.css";

const SubProduct = ({ sub, index }) => (
  <Reveal as="section" className={styles.sub} aria-labelledby={`sub-${index}`}>
    <h2 id={`sub-${index}`} className={styles.subTitle}>
      <span className={styles.subNum} aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      {sub.name}
    </h2>

    {sub.images?.length > 0 && <ImageStrip images={sub.images} alt={sub.name} />}
    {sub.imagesWithLabel?.length > 0 && <LabeledImageGrid items={sub.imagesWithLabel} />}

    {sub.description && (
      // Trusted static HTML from allProducts.js / locales/<code>.products.js
      <p className={`rich-text ${styles.subText}`} dangerouslySetInnerHTML={{ __html: sub.description }} />
    )}

    {sub.bullets?.length > 0 && (
      <ul className={styles.bullets}>
        {sub.bullets.map((item) => (
          <li key={item}>
            <PiCheckCircle aria-hidden="true" /> {item}
          </li>
        ))}
      </ul>
    )}

    {sub.steps?.length > 0 && (
      <ol className={styles.steps}>
        {sub.steps.map((step, stepIndex) => (
          <li key={step}>
            <span className={styles.stepNum} aria-hidden="true">
              {stepIndex + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    )}

    <SpecTable data={sub.specifications} />
  </Reveal>
);

const ProductPage = () => {
  const { slug } = useParams();
  const { t, products, localeUrl } = useI18n();
  const product = products.find(slug);

  if (!product) {
    return <NotFound title={t("product.notFoundTitle")} message={t("product.notFoundText")} />;
  }

  const { companyName } = constantValue;
  const pageUrl = localeUrl(`/product/${product.slug}`);
  const isScrap = product.slug === "stainless-steel-scrap";
  const isGrade = product.type === "grade";
  const enquiryMessage = isScrap ? t("whatsapp.scrap") : t("whatsapp.product", { product: product.name });

  return (
    <>
      <Helmet>
        <title>{`${product.name} | ${companyName}`}</title>
        <meta name="description" content={stripHtml(product.description).slice(0, 155)} />
        <link rel="canonical" href={pageUrl} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: t("common.home"), item: localeUrl("/") },
              { "@type": "ListItem", position: 2, name: t("common.products"), item: localeUrl("/#products") },
              { "@type": "ListItem", position: 3, name: product.name, item: pageUrl },
            ],
          })}
        </script>
      </Helmet>

      <PageHero
        eyebrow={isGrade ? t("product.eyebrowGrade") : isScrap ? t("product.eyebrowScrap") : t("product.eyebrowProduct")}
        title={product.name}
        subtitle={product.tagline}
        image={product.cover}
        breadcrumbs={[
          { label: t("common.home"), to: "/" },
          { label: isGrade ? t("common.grades") : t("common.products"), to: "/#products" },
          { label: product.productShortName },
        ]}
      />

      <div className={`section-tight ${styles.page}`}>
        <div className={`container ${styles.layout}`}>
          <article className={styles.content}>
            <section className={styles.overview} aria-label={t("product.overview")}>
              <ProductGallery key={product.slug} images={product.images} name={product.productShortName} />

              <div className={styles.intro}>
                <h2 className={styles.introTitle}>{t("product.overview")}</h2>
                {/* Trusted static HTML from allProducts.js / locales/<code>.products.js */}
                <div className={`rich-text ${styles.introText}`} dangerouslySetInnerHTML={{ __html: product.description }} />

                {product.highlights?.length > 0 && (
                  <ul className={styles.highlights}>
                    {product.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                <div className={styles.enquiry}>
                  <p className={styles.enquiryTitle}>
                    {isScrap ? t("product.scrapQuestion") : t("product.lookingFor", { name: product.productShortName })}
                  </p>
                  <p className={styles.enquiryText}>{isScrap ? t("product.scrapText") : t("product.buyText")}</p>
                  <div className={styles.enquiryActions}>
                    <a
                      href={whatsappLink(enquiryMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-gold"
                    >
                      <PiWhatsappLogo aria-hidden="true" />{" "}
                      {isScrap ? t("product.getScrapRate") : t("product.enquireWhatsapp")}
                      <NewTabHint />
                    </a>
                    <Link
                      to={`/contact?product=${product.slug}${isScrap ? "&type=sell" : ""}`}
                      className="btn btn-outline"
                    >
                      {t("product.requestQuote")} <PiArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            <Reveal>
              <SpecTable title={product.specTitle} data={product.specifications} />
            </Reveal>

            {product.subProducts?.map((sub, index) => (
              <SubProduct key={`${product.slug}-${index}`} sub={sub} index={index} />
            ))}
          </article>

          <aside className={styles.sidebar} aria-label={t("product.moreProducts")}>
            <SidebarList title={t("common.productRange")} items={products.main} activeSlug={product.slug} />
            <SidebarList title={t("common.grades")} items={products.grades} activeSlug={product.slug} />
            <QuickContact
              productName={isScrap ? t("product.scrapName") : product.name}
              whatsappMessage={enquiryMessage}
            />
          </aside>
        </div>
      </div>
    </>
  );
};

export default ProductPage;
