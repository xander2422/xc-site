"use client";

import Image from "next/image";
import content from "../content";
import useActiveChapter from "../lib/useActiveChapter";
import VideoCard from "./VideoCard";
import styles from "./Journey.module.css";

const anchor = (id) => `chapter-${id}`;

export default function Journey() {
  const { chapters } = content;
  const active = useActiveChapter(chapters.map((c) => anchor(c.id)));

  return (
    <section id="journey" className={styles.journey} aria-labelledby="journey-title">
      <div className={styles.inner}>
        <aside className={styles.rail}>
          <h2 id="journey-title" className="label">The journey</h2>
          <ol className={styles.years}>
            {chapters.map((c) => {
              const isActive = active === anchor(c.id);
              return (
                <li key={c.id}>
                  <a
                    href={`#${anchor(c.id)}`}
                    className={`${styles.year} ${isActive ? styles.active : ""}`}
                    aria-current={isActive ? "step" : undefined}
                  >
                    <span className={styles.dot} aria-hidden="true" />
                    {c.year}
                  </a>
                </li>
              );
            })}
          </ol>
        </aside>

        <ol className={styles.chapters}>
          {chapters.map((c, i) => (
            <li
              key={c.id}
              id={anchor(c.id)}
              className={`${styles.chapter} ${c.size === "short" ? styles.short : ""}`}
            >
              {c.size === "short" ? (
                <p className={styles.shortLine}>
                  <span className={styles.meta}>{String(i + 1).padStart(2, "0")} · {c.year}</span>
                  <strong className={styles.shortTitle}>{c.title}</strong>
                  <span className={styles.shortBody}>{c.body}</span>
                </p>
              ) : (
                <>
                  <span className={`display ${styles.bigYear}`}>{c.year}</span>
                  <p className={styles.meta}>{String(i + 1).padStart(2, "0")} · {c.year}</p>
                  <h3 className={`display ${styles.title}`}>{c.title}</h3>
                  <p className={styles.body}>{c.body}</p>
                  {c.stats?.length > 0 && (
                    <dl className={styles.stats}>
                      {c.stats.map((s) => (
                        <div key={s.label} className={styles.stat}>
                          <dt className={styles.statLabel}>{s.label}</dt>
                          <dd className={`display ${styles.statValue}`}>{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {c.photos?.length > 0 && (
                    <div className={styles.photos}>
                      {c.photos.map((p) => (
                        <figure key={p.src} className={styles.photo}>
                          <Image src={p.src} width={p.width} height={p.height} alt={p.alt} sizes="(min-width: 768px) 320px, 85vw" />
                          {p.caption && <figcaption>{p.caption}</figcaption>}
                        </figure>
                      ))}
                    </div>
                  )}
                  {c.videos?.length > 0 && (
                    <div className={`${styles.films} ${c.videos.every((v) => v.vertical) ? styles.shorts : ""}`}>
                      {c.videos.map((v) => (
                        <VideoCard key={v.id} id={v.id} title={v.title} vertical={v.vertical} />
                      ))}
                    </div>
                  )}
                </>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
