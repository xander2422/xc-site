import content from "../content";
import split from "./Split.module.css";
import styles from "./Consulting.module.css";

export default function Consulting() {
  const c = content.consulting;

  return (
    <section id="consulting" className={styles.consulting} aria-labelledby="consulting-title">
      <div className={`${split.inner} ${styles.inner}`}>
        <div className={split.heading}>
          <p className={`label ${styles.label}`}>{c.label}</p>
          <h2 id="consulting-title" className={`display ${styles.title}`}>{c.title}</h2>
          <p className={styles.body}>{c.body}</p>
        </div>

        <div className={styles.offer}>
          <div className={styles.offerHead}>
            <div>
              <h3 className={styles.offerName}>{c.offer}</h3>
              <p className={styles.detail}>{c.detail}</p>
            </div>
            <p className={`display ${styles.price}`}>{c.price}</p>
          </div>
          <ul className={styles.bullets}>
            {c.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <div className={styles.how}>
            <h4 className={styles.howTitle}>How it works</h4>
            <ol className={styles.steps}>
              {c.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
          <a href="#book" className={`btn ${styles.cta}`}>
            {c.cta} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
