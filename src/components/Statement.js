import content from "../content";
import styles from "./Statement.module.css";

// One big line on its own: a pause between the journey and the services.
export default function Statement() {
  const { lead, em } = content.statement;
  return (
    <section className={styles.statement} aria-label="In short">
      <p className={`display ${styles.line}`}>
        {lead} <em className={styles.em}>{em}</em>
      </p>
    </section>
  );
}
