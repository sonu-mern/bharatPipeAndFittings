import { PiCaretRight } from "react-icons/pi";
import { Diamonds, Stripes } from "../Decor/Decor";
import { useI18n } from "../../i18n/i18nContext";
import { Link } from "../../i18n/LocalizedLink";
import styles from "./PageHero.module.css";

// Banner for inner pages: breadcrumb + title + subtitle, optional faded image on the right
const PageHero = ({ eyebrow, title, subtitle, breadcrumbs = [], image }) => {
  const { t } = useI18n();

  return (
    <section className={styles.hero}>
      <div className={styles.bg} aria-hidden="true">
        {image && <img src={image} alt="" className={styles.image} />}
        <Diamonds className={styles.diamonds} />
        <Stripes className={styles.stripes} />
      </div>
      <div className={`container ${styles.inner}`}>
        {breadcrumbs.length > 0 && (
          <nav aria-label={t("common.breadcrumb")}>
            <ol className={styles.breadcrumb}>
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label}>
                    {crumb.to && !isLast ? (
                      <Link to={crumb.to}>{crumb.label}</Link>
                    ) : (
                      <span aria-current={isLast ? "page" : undefined}>{crumb.label}</span>
                    )}
                    {!isLast && <PiCaretRight aria-hidden="true" />}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
    </section>
  );
};

export default PageHero;
