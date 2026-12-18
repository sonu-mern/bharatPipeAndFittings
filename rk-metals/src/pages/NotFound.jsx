import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { PiArrowLeft, PiHouse } from "react-icons/pi";
import { Diamonds } from "../components/Decor/Decor";
import { useI18n } from "../i18n/i18nContext";
import { Link } from "../i18n/LocalizedLink";
import styles from "./NotFound.module.css";

const NotFound = ({ title, message }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useI18n();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <section className={styles.wrap}>
      <Helmet>
        <title>{t("notFound.metaTitle")}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Diamonds className={styles.diamonds} />
      <div className={`container ${styles.inner}`}>
        <p className={styles.code} aria-hidden="true">
          404
        </p>
        <h1 className={styles.title}>{title || t("notFound.title")}</h1>
        <p className={styles.text}>{message || t("notFound.message")}</p>
        <div className={styles.actions}>
          <Link to="/" className="btn btn-gold">
            <PiHouse aria-hidden="true" /> {t("notFound.backHome")}
          </Link>
          <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>
            <PiArrowLeft aria-hidden="true" /> {t("notFound.previous")}
          </button>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
