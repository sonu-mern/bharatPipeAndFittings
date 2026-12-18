import { Helmet } from "react-helmet-async";
import { PiPersonArmsSpread } from "react-icons/pi";
import PageHero from "../components/PageHero/PageHero";
import NewTabHint from "../components/A11y/NewTabHint";
import { useA11y } from "../a11y/a11yContext";
import { useI18n } from "../i18n/i18nContext";
import { Link } from "../i18n/LocalizedLink";
import { rich } from "../i18n/rich";
import { constantValue } from "../utils/constantValue";
import { formatMonthYear, telLink, whatsappLink } from "../utils/helperFunction";
import styles from "./AccessibilityPage.module.css";

const TOC = ["commitment", "features", "options", "keyboard", "screenReaders", "limitations", "feedback"];
const TOC_IDS = { screenReaders: "screen-readers" };

// Platform / type labels come from accessibility.platforms.* and accessibility.types.*
const screenReaders = [
  { name: "NVDA (NonVisual Desktop Access)", platform: "windows", type: "free", url: "https://www.nvaccess.org/" },
  { name: "JAWS", platform: "windows", type: "commercial", url: "https://www.freedomscientific.com/products/software/jaws/" },
  { name: "Narrator", platform: "windows", type: "builtIn" },
  { name: "VoiceOver", platform: "apple", type: "builtIn" },
  { name: "TalkBack", platform: "android", type: "builtIn" },
  { name: "ChromeVox", platform: "chromeos", type: "builtIn" },
  { name: "Orca", platform: "linux", type: "free" },
];

const AccessibilityPage = () => {
  const { openPanel } = useA11y();
  const { t, language, localeUrl } = useI18n();
  const { phones, companyEmail, accessibilityReviewedOn } = constantValue;
  const a = (key, vars) => t(`accessibility.${key}`, vars);
  const seeAlsoBefore = a("seeAlsoBefore");

  return (
    <>
      <Helmet>
        <title>{a("title")}</title>
        <meta name="description" content={a("metaDescription")} />
        <link rel="canonical" href={localeUrl("/accessibility")} />
      </Helmet>

      <PageHero
        eyebrow={a("eyebrow")}
        title={a("heading")}
        subtitle={a("subtitle")}
        breadcrumbs={[{ label: t("common.home"), to: "/" }, { label: a("heading") }]}
      />

      <div className={`section-tight ${styles.page}`}>
        <div className={`container ${styles.layout}`}>
          <nav className={styles.toc} aria-label={a("onThisPage")}>
            <h2 className={styles.tocTitle}>{a("onThisPage")}</h2>
            <ul>
              {TOC.map((key) => (
                <li key={key}>
                  <a href={`#${TOC_IDS[key] || key}`}>{a(`toc.${key}`)}</a>
                </li>
              ))}
            </ul>
          </nav>

          <article className={styles.content}>
            <section id="commitment" aria-labelledby="commitment-title">
              <h2 id="commitment-title">{a("toc.commitment")}</h2>
              {a("commitment").map((paragraph) => (
                <p key={paragraph}>{rich(paragraph)}</p>
              ))}
            </section>

            <section id="features" aria-labelledby="features-title">
              <h2 id="features-title">{a("toc.features")}</h2>
              <ul className={styles.list}>
                {a("features").map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>

            <section id="options" aria-labelledby="options-title">
              <h2 id="options-title">{a("toc.options")}</h2>
              <p>{rich(a("optionsText"))}</p>
              <button type="button" className="btn btn-gold" onClick={openPanel} aria-haspopup="dialog">
                <PiPersonArmsSpread aria-hidden="true" /> {a("openOptions")}
              </button>
            </section>

            <section id="keyboard" aria-labelledby="keyboard-title">
              <h2 id="keyboard-title">{a("toc.keyboard")}</h2>
              <div className={styles.tableWrap}>
                {/* Explicit roles keep table semantics when small screens stack the rows */}
                <table className={styles.table} role="table">
                  <caption className="sr-only">{a("keyboardCaption")}</caption>
                  <thead role="rowgroup">
                    <tr role="row">
                      <th scope="col" role="columnheader">
                        {a("keyHeader")}
                      </th>
                      <th scope="col" role="columnheader">
                        {a("actionHeader")}
                      </th>
                    </tr>
                  </thead>
                  <tbody role="rowgroup">
                    {a("keys").map((row) => (
                      <tr key={row.keys} role="row">
                        <th scope="row" role="rowheader">
                          <kbd>{row.keys}</kbd>
                        </th>
                        <td role="cell" data-label={a("actionHeader")}>
                          {row.action}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="screen-readers" aria-labelledby="screen-readers-title">
              <h2 id="screen-readers-title">{a("toc.screenReaders")}</h2>
              <p>{a("screenReadersIntro")}</p>
              <div className={styles.tableWrap}>
                <table className={styles.table} role="table">
                  <caption className="sr-only">{a("screenReadersCaption")}</caption>
                  <thead role="rowgroup">
                    <tr role="row">
                      <th scope="col" role="columnheader">
                        {a("readerHeader")}
                      </th>
                      <th scope="col" role="columnheader">
                        {a("platformHeader")}
                      </th>
                      <th scope="col" role="columnheader">
                        {a("typeHeader")}
                      </th>
                    </tr>
                  </thead>
                  <tbody role="rowgroup">
                    {screenReaders.map((reader) => (
                      <tr key={reader.name} role="row">
                        <th scope="row" role="rowheader" lang="en">
                          {reader.url ? (
                            <a href={reader.url} target="_blank" rel="noopener noreferrer">
                              {reader.name}
                              <span lang={language.code}>
                                <NewTabHint />
                              </span>
                            </a>
                          ) : (
                            reader.name
                          )}
                        </th>
                        <td role="cell" data-label={a("platformHeader")}>
                          {a(`platforms.${reader.platform}`)}
                        </td>
                        <td role="cell" data-label={a("typeHeader")}>
                          {a(`types.${reader.type}`)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="limitations" aria-labelledby="limitations-title">
              <h2 id="limitations-title">{a("toc.limitations")}</h2>
              <ul className={styles.list}>
                {a("limitations").map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="feedback" aria-labelledby="feedback-title">
              <h2 id="feedback-title">{a("toc.feedback")}</h2>
              <p>{a("feedbackText")}</p>
              <ul className={styles.contactList}>
                <li>
                  {a("phone")}{" "}
                  {phones.map((phone, index) => (
                    <span key={phone.number}>
                      {index > 0 && " / "}
                      <a href={telLink(phone.number)}>{phone.display}</a>
                    </span>
                  ))}
                </li>
                <li>
                  {a("email")}{" "}
                  <a href={`mailto:${companyEmail}?subject=${encodeURIComponent(a("mailSubject"))}`}>{companyEmail}</a>
                </li>
                <li>
                  {a("whatsapp")}{" "}
                  <a href={whatsappLink(t("whatsapp.feedback"))} target="_blank" rel="noopener noreferrer">
                    {a("sendMessage")}
                    <NewTabHint />
                  </a>
                </li>
              </ul>
              <p className={styles.meta}>
                {a("reviewed", { date: formatMonthYear(accessibilityReviewedOn, language.locale) })}{" "}
                {seeAlsoBefore && `${seeAlsoBefore} `}
                <Link to="/sitemap">{a("seeAlsoLink")}</Link>
                {a("seeAlsoAfter")}
              </p>
            </section>
          </article>
        </div>
      </div>
    </>
  );
};

export default AccessibilityPage;
