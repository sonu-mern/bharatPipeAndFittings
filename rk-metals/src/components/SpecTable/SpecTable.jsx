import { useI18n } from "../../i18n/i18nContext";
import { hasEmptyKey } from "../../utils/helperFunction";
import styles from "./SpecTable.module.css";

// Key/value specification table. Skips empty values; renders nothing when there is no data.
// Keys are the English labels from allProducts.js; specLabel() translates them.
const SpecTable = ({ title, data }) => {
  const { t, specLabel } = useI18n();
  if (!data || typeof data !== "object" || hasEmptyKey(data)) return null;
  const rows = Object.entries(data).filter(
    ([, value]) => value !== "" && value !== null && value !== undefined
  );
  if (rows.length === 0) return null;

  return (
    <div className={styles.wrap}>
      {/* Explicit roles keep table semantics when small screens stack the rows */}
      <table className={styles.table} role="table">
        {title && <caption className={styles.caption}>{title}</caption>}
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">
              {t("spec.specification")}
            </th>
            <th scope="col" role="columnheader">
              {t("spec.details")}
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map(([key, value]) => (
            <tr key={key} role="row">
              <th scope="row" role="rowheader">
                {specLabel(key)}
              </th>
              <td role="cell">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SpecTable;
