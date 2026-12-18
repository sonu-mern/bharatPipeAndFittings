import {
  PiClock,
  PiEnvelopeSimple,
  PiFacebookLogo,
  PiInstagramLogo,
  PiLinkedinLogo,
  PiMapPin,
  PiPhoneCall,
  PiWhatsappLogo,
} from "react-icons/pi";
import Logo from "../Logo/Logo";
import { Stripes } from "../Decor/Decor";
import NewTabHint from "../A11y/NewTabHint";
import { useI18n } from "../../i18n/i18nContext";
import { Link } from "../../i18n/LocalizedLink";
import { constantValue } from "../../utils/constantValue";
import { telLink, whatsappLink } from "../../utils/helperFunction";
import styles from "./Footer.module.css";

const quickLinks = [
  { key: "common.home", to: "/" },
  { key: "footer.aboutUs", to: "/about" },
  { key: "common.products", to: "/#products" },
  { key: "nav.sellScrap", to: "/product/stainless-steel-scrap" },
  { key: "nav.contact", to: "/contact" },
];

const socialIcons = {
  facebook: PiFacebookLogo,
  instagram: PiInstagramLogo,
  linkedin: PiLinkedinLogo,
};

const Footer = () => {
  const { t, products } = useI18n();
  const socials = Object.entries(constantValue.social).filter(([, url]) => Boolean(url));

  return (
    <footer className={styles.footer}>
      <Stripes className={styles.stripes} />
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Logo />
            <p className={styles.about}>{t("footer.about")}</p>
            {socials.length > 0 && (
              <div className={styles.socials}>
                {socials.map(([name, url]) => {
                  const Icon = socialIcons[name];
                  return (
                    <a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.social}
                      aria-label={`${name} ${t("common.newTab")}`}
                    >
                      {Icon && <Icon aria-hidden="true" />}
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <nav className={styles.col} aria-label={t("footer.quickLinksNav")}>
            <h3 className={styles.colTitle}>{t("footer.quickLinks")}</h3>
            <ul className={styles.list}>
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <Link to={link.to} className={styles.link}>
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.col} aria-label={t("footer.productsNav")}>
            <h3 className={styles.colTitle}>{t("footer.productsGrades")}</h3>
            <ul className={styles.list}>
              {[...products.main, ...products.grades].map((product) => (
                <li key={product.slug}>
                  <Link to={`/product/${product.slug}`} className={styles.link}>
                    {product.productShortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>{t("footer.getInTouch")}</h3>
            <ul className={styles.contact}>
              <li>
                <PiPhoneCall aria-hidden="true" />
                <span>
                  {constantValue.phones.map((phone) => (
                    <a key={phone.number} href={telLink(phone.number)} className={styles.contactLink}>
                      {phone.display}
                    </a>
                  ))}
                </span>
              </li>
              <li>
                <PiWhatsappLogo aria-hidden="true" />
                <a
                  href={whatsappLink(t("whatsapp.general"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  {t("footer.chatWhatsapp")}
                  <NewTabHint />
                </a>
              </li>
              <li>
                <PiEnvelopeSimple aria-hidden="true" />
                <a href={`mailto:${constantValue.companyEmail}`} className={styles.contactLink}>
                  {constantValue.companyEmail}
                </a>
              </li>
              <li>
                <PiMapPin aria-hidden="true" />
                <span>{t("contactInfo.address")}</span>
              </li>
              <li>
                <PiClock aria-hidden="true" />
                <span>
                  {t("contactInfo.hours").map((slot) => (
                    <span key={slot.days} className={styles.hours}>
                      {slot.days}: {slot.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <p className={styles.watermark} aria-hidden="true" lang="en">
          {constantValue.companyName}
        </p>

        <div className={styles.bottom}>
          <p>
            &copy; {new Date().getFullYear()} {constantValue.companyName}. {t("footer.rights")}
          </p>
          <nav aria-label={t("footer.policyNav")}>
            <ul className={styles.policyLinks}>
              <li>
                <Link to="/accessibility">{t("a11y.statement")}</Link>
              </li>
              <li>
                <Link to="/accessibility#screen-readers">{t("a11y.screenReader")}</Link>
              </li>
              <li>
                <Link to="/sitemap">{t("a11y.sitemap")}</Link>
              </li>
            </ul>
          </nav>
          <p>
            {t("footer.designedBy")}{" "}
            <a href="https://sonumahto.netlify.app/" target="_blank" rel="noopener noreferrer" className={styles.credit}>
              Sonu Mahto
              <NewTabHint />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
