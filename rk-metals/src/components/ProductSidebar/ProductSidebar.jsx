import { PiCaretRight, PiEnvelopeSimple, PiPhoneCall, PiWhatsappLogo } from "react-icons/pi";
import NewTabHint from "../A11y/NewTabHint";
import { useI18n } from "../../i18n/i18nContext";
import { Link } from "../../i18n/LocalizedLink";
import { constantValue } from "../../utils/constantValue";
import { getProductIcon } from "../../utils/icons";
import { cx, mailLink, telLink, whatsappLink } from "../../utils/helperFunction";
import styles from "./ProductSidebar.module.css";

export const SidebarList = ({ title, items, activeSlug }) => (
  <nav className={styles.box} aria-label={title}>
    <h2 className={styles.title}>{title}</h2>
    <ul className={styles.list}>
      {items.map((item) => {
        const Icon = getProductIcon(item.icon);
        const isActive = item.slug === activeSlug;
        return (
          <li key={item.slug}>
            <Link
              to={`/product/${item.slug}`}
              className={cx(styles.link, isActive && styles.active)}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className={styles.icon} aria-hidden="true" />
              <span>{item.productShortName}</span>
              <PiCaretRight className={styles.caret} aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ul>
  </nav>
);

// whatsappMessage: pre-filled WhatsApp text; productName: used in the email subject
export const QuickContact = ({ productName, whatsappMessage }) => {
  const { t } = useI18n();
  const [primaryPhone] = constantValue.phones;

  return (
    <div className={cx(styles.box, styles.contact)}>
      <h2 className={styles.contactTitle}>{t("product.quickQuote")}</h2>
      <p className={styles.contactText}>{t("product.quickQuoteText")}</p>
      <div className={styles.contactActions}>
        <a
          href={whatsappLink(whatsappMessage || t("whatsapp.general"))}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-dark btn-whatsapp"
        >
          <PiWhatsappLogo aria-hidden="true" /> {t("product.whatsapp")}
          <NewTabHint />
        </a>
        <a href={telLink(primaryPhone.number)} className="btn btn-dark-outline">
          <PiPhoneCall aria-hidden="true" /> {primaryPhone.display}
        </a>
        <a
          href={mailLink(
            productName ? t("product.enquirySubject", { product: productName }) : t("product.enquiryGeneral")
          )}
          className={styles.mail}
        >
          <PiEnvelopeSimple aria-hidden="true" /> {constantValue.companyEmail}
        </a>
      </div>
    </div>
  );
};
