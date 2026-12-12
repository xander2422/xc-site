import content from "../content";
import { getLatestVideos } from "../lib/youtube";
import VideoCard from "./VideoCard";
import styles from "./Videos.module.css";

export default async function Videos() {
  const { channelId, channelUrl } = content.youtube;
  const videos = await getLatestVideos(channelId, 3);
  if (videos.length === 0) return null;

  return (
    <section id="videos" className={styles.videos} aria-labelledby="videos-title">
      <div className={styles.inner}>
        <div className={styles.head}>
          <div>
            <p className="label">On YouTube</p>
            <h2 id="videos-title" className={`display ${styles.title}`}>Latest videos</h2>
          </div>
          {channelUrl && (
            <a href={channelUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
              Subscribe <span aria-hidden="true">→</span>
            </a>
          )}
        </div>

        <div className={styles.grid}>
          {videos.map((v, i) => (
            <VideoCard key={v.id} id={v.id} title={v.title} size={i === 0 ? "large" : "small"} />
          ))}
        </div>
      </div>
    </section>
  );
}
