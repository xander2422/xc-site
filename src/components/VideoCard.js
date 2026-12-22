"use client";

import { useState } from "react";
import styles from "./VideoCard.module.css";

// Shows the thumbnail; the real player (and YouTube's scripts) load only on click.
export default function VideoCard({ id, title, size = "small", vertical = false }) {
  const [playing, setPlaying] = useState(false);
  // Shorts have their own full-height cover; the standard one is cropped sideways
  const cover = vertical ? "oardefault" : "hqdefault";

  return (
    <figure className={`${styles.card} ${size === "large" ? styles.large : ""}`}>
      <div className={`${styles.frame} ${vertical ? styles.vertical : ""}`}>
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className={styles.media}
          />
        ) : (
          <button type="button" className={styles.thumbBtn} onClick={() => setPlaying(true)} aria-label={`Play: ${title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${id}/${cover}.jpg`} alt="" loading="lazy" className={styles.media} />
            <span className={styles.play} aria-hidden="true">▶</span>
          </button>
        )}
      </div>
      <figcaption className={styles.caption}>{title}</figcaption>
    </figure>
  );
}
