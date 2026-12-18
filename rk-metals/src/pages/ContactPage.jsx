import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  PiCheckCircle,
  PiClock,
  PiEnvelopeSimple,
  PiMapPin,
  PiPaperPlaneTilt,
  PiPhoneCall,
  PiUser,
  PiWhatsappLogo,
} from "react-icons/pi";
import PageHero from "../components/PageHero/PageHero";
import Reveal from "../components/Reveal/Reveal";
import NewTabHint from "../components/A11y/NewTabHint";
import { useI18n } from "../i18n/i18nContext";
import { constantValue } from "../utils/constantValue";
import { allProducts } from "../utils/allProducts";
import { cx, mailLink, telLink, whatsappLink } from "../utils/helperFunction";
import styles from "./ContactPage.module.css";

// Labels come from contact.types.<value>
const enquiryTypes = ["buy", "sell", "general"];

const emptyForm = {
  fullName: "",
  companyName: "",
  phoneNumber: "",
  email: "",
  enquiryType: "buy",
  product: "",
  message: "",
};

const validate = (data, t) => {
  const errors = {};
  if (data.fullName.trim().length < 2) errors.fullName = t("contact.errors.fullName");

  const digits = data.phoneNumber.replace(/\D/g, "");
  if (!data.phoneNumber.trim()) errors.phoneNumber = t("contact.errors.phoneRequired");
  else if (!/^\+?[\d\s\-()]+$/.test(data.phoneNumber) || digits.length < 10 || digits.length > 13)
    errors.phoneNumber = t("contact.errors.phoneInvalid");

  if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = t("contact.errors.email");

  if (!data.message.trim()) errors.message = t("contact.errors.messageRequired");
  else if (data.message.trim().length < 10) errors.message = t("contact.errors.messageShort");

  return errors;
};

// The enquiry is written in the visitor's language
const buildEnquiryText = (data, t, products) => {
  const label = (key) => t(`contact.message.${key}`);
  const product = products.find(data.product)?.name;
  const lines = [`${label("type")}: ${t(`contact.types.${data.enquiryType}`)}`];
  if (product) lines.push(`${label("product")}: ${product}`);
  lines.push(`${label("name")}: ${data.fullName.trim()}`);
  if (data.companyName.trim()) lines.push(`${label("company")}: ${data.companyName.trim()}`);
  lines.push(`${label("phone")}: ${data.phoneNumber.trim()}`);
  if (data.email.trim()) lines.push(`${label("email")}: ${data.email.trim()}`);
  lines.push("", data.message.trim());
  return lines.join("\n");
};

const ContactPage = () => {
  const { t, products, localeUrl } = useI18n();
  const [searchParams] = useSearchParams();
  const formRef = useRef(null);
  const [submittedVia, setSubmittedVia] = useState(null);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState(() => {
    const product = searchParams.get("product");
    const type = searchParams.get("type");
    return {
      ...emptyForm,
      product: allProducts.some((p) => p.slug === product) ? product : "",
      enquiryType: enquiryTypes.includes(type) ? type : emptyForm.enquiryType,
    };
  });

  const { phones, companyEmail, contactPerson, companyName } = constantValue;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const channel = event.nativeEvent.submitter?.value === "email" ? "email" : "whatsapp";
    const newErrors = validate(formData, t);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      const firstInvalid = formRef.current?.querySelector(`[name="${Object.keys(newErrors)[0]}"]`);
      firstInvalid?.focus();
      return;
    }

    const details = buildEnquiryText(formData, t, products);
    if (channel === "email") {
      window.location.href = mailLink(t("contact.emailSubject", { name: formData.fullName.trim() }), details);
    } else {
      window.open(whatsappLink(t("whatsapp.enquiry", { details })), "_blank", "noopener,noreferrer");
    }
    setSubmittedVia(channel);
    setFormData(emptyForm);
    setErrors({});
  };

  const requiredFields = ["fullName", "phoneNumber", "message"];

  const fieldProps = (name) => ({
    id: name,
    name,
    value: formData[name],
    onChange: handleChange,
    "aria-required": requiredFields.includes(name) ? true : undefined,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const fieldError = (name) =>
    errors[name] ? (
      <span id={`${name}-error`} className={styles.error} role="alert">
        {errors[name]}
      </span>
    ) : null;

  return (
    <>
      <Helmet>
        <title>{t("contact.title")}</title>
        <meta name="description" content={t("contact.metaDescription", { phone: phones[0].display })} />
        <link rel="canonical" href={localeUrl("/contact")} />
      </Helmet>

      <PageHero
        eyebrow={t("contact.eyebrow")}
        title={t("contact.heading")}
        subtitle={t("contact.subtitle")}
        breadcrumbs={[{ label: t("common.home"), to: "/" }, { label: t("contact.breadcrumb") }]}
      />

      <section className="section-tight" aria-label={t("contact.detailsRegion")}>
        <div className={`container ${styles.cards}`}>
          <Reveal className={styles.card}>
            <PiPhoneCall className={styles.cardIcon} aria-hidden="true" />
            <h2 className={styles.cardTitle}>{t("contact.callUs")}</h2>
            {phones.map((phone) => (
              <a key={phone.number} href={telLink(phone.number)} className={styles.cardLink}>
                {phone.display}
              </a>
            ))}
          </Reveal>
          <Reveal className={styles.card} delay={80}>
            <PiWhatsappLogo className={styles.cardIcon} aria-hidden="true" />
            <h2 className={styles.cardTitle}>{t("contact.whatsapp")}</h2>
            <a
              href={whatsappLink(t("whatsapp.general"))}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cardLink}
            >
              {t("contact.chat")}
              <NewTabHint />
            </a>
            <a
              href={whatsappLink(t("whatsapp.scrap"))}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cardLink}
            >
              {t("contact.scrapRate")}
              <NewTabHint />
            </a>
          </Reveal>
          <Reveal className={styles.card} delay={160}>
            <PiEnvelopeSimple className={styles.cardIcon} aria-hidden="true" />
            <h2 className={styles.cardTitle}>{t("contact.email")}</h2>
            <a href={`mailto:${companyEmail}`} className={cx(styles.cardLink, styles.breakAll)}>
              {companyEmail}
            </a>
          </Reveal>
          <Reveal className={styles.card} delay={240}>
            <PiMapPin className={styles.cardIcon} aria-hidden="true" />
            <h2 className={styles.cardTitle}>{t("contact.location")}</h2>
            <p className={styles.cardText}>{t("contactInfo.address")}</p>
          </Reveal>
        </div>
      </section>

      <section className="section-tight" aria-labelledby="enquiry-title">
        <div className={`container ${styles.layout}`}>
          <Reveal className={styles.formCard}>
            <h2 id="enquiry-title" className={styles.formTitle}>
              {t("contact.formTitle")}
            </h2>
            <p className={styles.formIntro}>{t("contact.formIntro")}</p>

            {submittedVia ? (
              <div className={styles.success} role="status">
                <PiCheckCircle className={styles.successIcon} aria-hidden="true" />
                <h3>{t("contact.successTitle")}</h3>
                <p>
                  {t("contact.successText", {
                    channel: submittedVia === "email" ? t("contact.channelEmail") : t("contact.channelWhatsapp"),
                  })}
                </p>
                <button type="button" className="btn btn-outline" onClick={() => setSubmittedVia(null)}>
                  {t("contact.another")}
                </button>
              </div>
            ) : (
              <form ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate>
                <fieldset className={styles.typeGroup}>
                  <legend className={styles.label}>{t("contact.iWantTo")}</legend>
                  <div className={styles.typeOptions}>
                    {enquiryTypes.map((type) => (
                      <label
                        key={type}
                        className={cx(styles.typeOption, formData.enquiryType === type && styles.typeActive)}
                      >
                        <input
                          type="radio"
                          name="enquiryType"
                          value={type}
                          checked={formData.enquiryType === type}
                          onChange={handleChange}
                        />
                        {t(`contact.types.${type}`)}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className={styles.row}>
                  <div className={styles.group}>
                    <label htmlFor="fullName" className={styles.label}>
                      {t("contact.fields.fullName")}
                    </label>
                    <input
                      type="text"
                      autoComplete="name"
                      placeholder={t("contact.placeholders.fullName")}
                      className={styles.input}
                      {...fieldProps("fullName")}
                    />
                    {fieldError("fullName")}
                  </div>
                  <div className={styles.group}>
                    <label htmlFor="companyName" className={styles.label}>
                      {t("contact.fields.companyName")}
                    </label>
                    <input
                      type="text"
                      autoComplete="organization"
                      placeholder={t("contact.placeholders.companyName")}
                      className={styles.input}
                      {...fieldProps("companyName")}
                    />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.group}>
                    <label htmlFor="phoneNumber" className={styles.label}>
                      {t("contact.fields.phoneNumber")}
                    </label>
                    <input
                      type="tel"
                      autoComplete="tel"
                      placeholder={t("contact.placeholders.phoneNumber")}
                      className={styles.input}
                      {...fieldProps("phoneNumber")}
                    />
                    {fieldError("phoneNumber")}
                  </div>
                  <div className={styles.group}>
                    <label htmlFor="email" className={styles.label}>
                      {t("contact.fields.email")}
                    </label>
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder={t("contact.placeholders.email")}
                      className={styles.input}
                      {...fieldProps("email")}
                    />
                    {fieldError("email")}
                  </div>
                </div>

                <div className={styles.group}>
                  <label htmlFor="product" className={styles.label}>
                    {t("contact.fields.product")}
                  </label>
                  <select className={styles.input} {...fieldProps("product")}>
                    <option value="">{t("contact.placeholders.product")}</option>
                    {products.all.map((product) => (
                      <option key={product.slug} value={product.slug}>
                        {product.productShortName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.group}>
                  <label htmlFor="message" className={styles.label}>
                    {t("contact.fields.message")}
                  </label>
                  <textarea
                    rows={5}
                    placeholder={t("contact.placeholders.message")}
                    className={cx(styles.input, styles.textarea)}
                    {...fieldProps("message")}
                  />
                  {fieldError("message")}
                </div>

                <div className={styles.submitRow}>
                  <button type="submit" value="whatsapp" className="btn btn-gold">
                    <PiWhatsappLogo aria-hidden="true" /> {t("contact.sendWhatsapp")}
                    <NewTabHint />
                  </button>
                  <button type="submit" value="email" className="btn btn-outline">
                    <PiPaperPlaneTilt aria-hidden="true" /> {t("contact.sendEmail")}
                  </button>
                </div>
              </form>
            )}
          </Reveal>

          <Reveal className={styles.aside} delay={120}>
            <div className={styles.person}>
              <span className={styles.personIcon}>
                <PiUser aria-hidden="true" />
              </span>
              <div>
                <p className={styles.personLabel}>{t("contact.talkTo")}</p>
                <p className={styles.personName}>{contactPerson}</p>
                <p className={styles.personRole} lang="en">
                  {companyName}
                </p>
              </div>
            </div>

            <div className={styles.hours}>
              <h3 className={styles.asideTitle}>
                <PiClock aria-hidden="true" /> {t("contact.hours")}
              </h3>
              <ul>
                {t("contactInfo.hours").map((slot) => (
                  <li key={slot.days}>
                    <span>{slot.days}</span>
                    <span>{slot.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.tips}>
              <h3 className={styles.asideTitle}>{t("contact.fasterQuote")}</h3>
              <p>
                <strong>{t("contact.buyingLabel")}</strong> {t("contact.buyingTip")}
              </p>
              <p>
                <strong>{t("contact.sellingLabel")}</strong> {t("contact.sellingTip")}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
