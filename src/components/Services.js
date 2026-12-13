import content from "../content";
import split from "./Split.module.css";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section id="services" className={split.section} aria-labelledby="services-title">
      <div className={split.inner}>
        <div className={split.heading}>
          <p className="label">What I do</p>
          <h2 id="services-title" className={`display ${split.title}`}>
            Growth operator.
            <br />
            Whatever moves revenue.
          </h2>
        </div>

        <ol className={styles.list}>
          {content.services.map((s, i) => (
            <li key={s.title} className={styles.row}>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={styles.name}>{s.title}</h3>
              <p className={styles.body}>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
