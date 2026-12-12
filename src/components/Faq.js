import content from "../content";
import split from "./Split.module.css";
import styles from "./Faq.module.css";

export default function Faq() {
  return (
    <section id="faq" className={split.section} aria-labelledby="faq-title">
      <div className={split.inner}>
        <div className={split.heading}>
          <p className="label">FAQ</p>
          <h2 id="faq-title" className={`display ${split.title}`}>
            Common
            <br />
            questions.
          </h2>
        </div>

        <div className={styles.list}>
          {content.faq.map((f) => (
            <details key={f.q} className={styles.item}>
              <summary className={styles.q}>
                {f.q}
                <span className={styles.icon} aria-hidden="true">+</span>
              </summary>
              <p className={styles.a}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
