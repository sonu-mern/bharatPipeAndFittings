import { PiArrowRight } from "react-icons/pi";
import SectionHeading from "../SectionHeading/SectionHeading";
import Reveal from "../Reveal/Reveal";
import { useI18n } from "../../i18n/i18nContext";
import { Link } from "../../i18n/LocalizedLink";
import { rich } from "../../i18n/rich";
import { cx } from "../../utils/helperFunction";
import styles from "./GradeCompare.module.css";

// Typical composition (AISI). Bars show each value relative to the larger of the two grades;
// level: null hides the bar. Chip, summary and uses are translated (gradeCompare.grades.<slug>).
const grades = [
  {
    slug: "ss-304-304l",
    name: "SS 304 / 304L",
    composition: [
      { element: "chromium", value: "18 - 20 %", level: 100 },
      { element: "nickel", value: "8 - 10.5 %", level: 72 },
      { element: "molybdenum", value: "-", level: 0 },
      { element: "carbon", value: "≤ 0.08 % (L: ≤ 0.03 %)", level: null },
    ],
    codes: "UNS S30400 / S30403 · EN 1.4301 / 1.4307",
  },
  {
    slug: "ss-316-316l",
    name: "SS 316 / 316L",
    composition: [
      { element: "chromium", value: "16 - 18 %", level: 88 },
      { element: "nickel", value: "10 - 14 %", level: 100 },
      { element: "molybdenum", value: "2 - 3 %", level: 100 },
      { element: "carbon", value: "≤ 0.08 % (L: ≤ 0.03 %)", level: null },
    ],
    codes: "UNS S31600 / S31603 · EN 1.4401 / 1.4404",
  },
];

const GradeCompare = () => {
  const { t } = useI18n();

  return (
    <section className="section" aria-labelledby="grades-title">
      <div className="container">
        <SectionHeading
          eyebrow={t("gradeCompare.eyebrow")}
          align="center"
          title={<span id="grades-title">{rich(t("gradeCompare.title"))}</span>}
          description={t("gradeCompare.description")}
        />

        <div className={styles.cards}>
          {grades.map((grade, index) => {
            const copy = t(`gradeCompare.grades.${grade.slug}`);
            return (
              <Reveal key={grade.slug} className={cx(styles.card, index === 1 && styles.cardAlt)} delay={index * 120}>
                <div className={styles.cardHead}>
                  <h3 className={styles.name}>{grade.name}</h3>
                  <span className={styles.chip}>{copy.chip}</span>
                </div>
                <p className={styles.summary}>{copy.summary}</p>

                <dl className={styles.composition}>
                  {grade.composition.map((row) => (
                    <div key={row.element} className={styles.row}>
                      <dt>{t(`gradeCompare.elements.${row.element}`)}</dt>
                      <dd>
                        <span className={styles.value}>{row.value}</span>
                        {row.level !== null && (
                          <span className={styles.bar} aria-hidden="true">
                            <span style={{ width: `${row.level}%` }} />
                          </span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className={styles.codes}>{grade.codes}</p>
                <ul className={styles.uses} aria-label={t("gradeCompare.typicalUses")}>
                  {copy.uses.map((use) => (
                    <li key={use}>{use}</li>
                  ))}
                </ul>
                <Link to={`/product/${grade.slug}`} className={styles.more}>
                  {t("gradeCompare.explore", { name: grade.name })} <PiArrowRight aria-hidden="true" />
                </Link>
              </Reveal>
            );
          })}
          <span className={styles.vs} aria-hidden="true">
            vs
          </span>
        </div>
        <p className={styles.note}>{t("gradeCompare.note")}</p>
      </div>
    </section>
  );
};

export default GradeCompare;
