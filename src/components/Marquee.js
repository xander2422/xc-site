import content from "../content";
import styles from "./Marquee.module.css";

export default function Marquee() {
  const { clients } = content;

  return (
    <section className={styles.marquee} aria-label="Clients">
      <div className={styles.inner}>
        <p className={`label ${styles.lead}`}>Worked with</p>
        <div className={styles.window}>
          <div className={styles.track}>
            <ul className={styles.list}>
              {clients.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <ul className={styles.list} aria-hidden="true">
              {clients.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
