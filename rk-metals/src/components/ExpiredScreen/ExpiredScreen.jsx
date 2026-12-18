import { constantValue } from "../../utils/constantValue";
import styles from "./ExpiredScreen.module.css";

const ExpiredScreen = () => (
  <div className={styles.wrap} role="alert">
    <div className={styles.card}>
      <h1 className={styles.title}>{constantValue.expiryMessage || "Subscription expired"}</h1>
      <p className={styles.date}>Expiry Date: {constantValue.expiryDateISO}</p>
    </div>
  </div>
);

export default ExpiredScreen;
