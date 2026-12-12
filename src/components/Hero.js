import Image from "next/image";
import content from "../content";
import styles from "./Hero.module.css";
import portrait from "../../public/Images/Xander-cayetano-marketer-growth-strategist.jpg";

export default function Hero() {
  const { label, firstName, lastName, intro, primaryCta, secondaryCta, stats } = content.hero;

  return (
    <section id="top" className={styles.hero}>
      <div className={styles.text}>
        <p className="label">
          {label.map((part, i) => (
            <span key={part}>
              {i > 0 && <span className={styles.sep} aria-hidden="true"> / </span>}
              {part}
            </span>
          ))}
        </p>

        <h1 className={`display ${styles.name}`}>
          {firstName}
          <br />
          {lastName}
        </h1>

        <p className={styles.intro}>{intro}</p>

        <div className={styles.actions}>
          <a href="#book" className="btn">{primaryCta}</a>
          <a href="#journey" className="link-arrow">{secondaryCta} <span aria-hidden="true">↓</span></a>
        </div>

        <dl className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <dt className="visually-hidden">{s.label}</dt>
              <dd>
                <span className={`display ${styles.statValue}`}>{s.value}</span>
                <span className={styles.statLabel} aria-hidden="true">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={styles.photo}>
        <Image
          src={portrait}
          alt={`Portrait of ${firstName} ${lastName}`}
          fill
          priority
          placeholder="blur"
          sizes="(max-width: 767px) 100vw, 45vw"
          className={styles.img}
        />
      </div>
    </section>
  );
}
