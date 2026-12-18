import { PiArrowRight } from "react-icons/pi";
import SectionHeading from "../SectionHeading/SectionHeading";
import Reveal from "../Reveal/Reveal";
import { useI18n } from "../../i18n/i18nContext";
import { Link } from "../../i18n/LocalizedLink";
import { rich } from "../../i18n/rich";
import { getProductIcon } from "../../utils/icons";
import { cx } from "../../utils/helperFunction";
import styles from "./ProductSection.module.css";

const ProductSection = () => {
  const { t, products } = useI18n();

  return (
    <section className="section" id="products" aria-labelledby="products-title">
      <div className="container">
        <div className={styles.head}>
          <SectionHeading
            eyebrow={t("productSection.eyebrow")}
            title={<span id="products-title">{rich(t("productSection.title"))}</span>}
            description={t("productSection.description")}
          />
        </div>

        <ul className={styles.grid}>
          {products.main.map((product, index) => {
            const isScrap = product.slug === "stainless-steel-scrap";
            const Icon = getProductIcon(product.icon);
            return (
              <Reveal as="li" key={product.slug} className={styles.cell} delay={(index % 3) * 90}>
                <Link to={`/product/${product.slug}`} className={cx(styles.card, isScrap && styles.scrapCard)}>
                  {!isScrap && <img src={product.cover} alt="" className={styles.image} loading="lazy" />}
                  <span className={styles.num} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.grades} aria-hidden="true">
                    {product.grades.map((grade) => (
                      <span key={grade}>{grade}</span>
                    ))}
                  </span>
                  {isScrap && <Icon className={styles.scrapIcon} aria-hidden="true" />}
                  <span className={styles.body}>
                    <span className={styles.name}>{product.productShortName}</span>
                    <span className={styles.line}>{product.cardLine}</span>
                    <span className={styles.explore}>
                      {isScrap ? t("productSection.scrapRate") : t("productSection.explore")}{" "}
                      <PiArrowRight aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default ProductSection;
