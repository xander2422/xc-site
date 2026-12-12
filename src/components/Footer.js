import content from "../content";
import styles from "./Footer.module.css";

export default function Footer() {
  const socials = content.socials.filter((s) => s.url);

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© {new Date().getFullYear()} Xander Cayetano</p>
        <ul className={styles.socials}>
          {socials.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
