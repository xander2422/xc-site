"use client";

import { useEffect, useState } from "react";
import content from "../content";
import styles from "./Nav.module.css";

const LINKS = [
  ["Journey", "#journey"],
  ["Services", "#services"],
  ["Videos", "#videos"],
  ["FAQ", "#faq"],
].filter(([, href]) => href !== "#videos" || content.youtube.channelId);

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { firstName, lastName } = content.hero;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`${styles.nav} ${scrolled || open ? styles.solid : ""}`}>
      <div className={styles.inner}>
        <a href="#top" className={styles.name} onClick={close}>
          {firstName} {lastName}
        </a>

        <nav aria-label="Main" className={styles.links}>
          {LINKS.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
          <a href="#book" className={`btn ${styles.cta}`}>Book a call</a>
        </nav>

        <button
          type="button"
          className={styles.menuBtn}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={open ? styles.barOpenTop : ""} />
          <span className={open ? styles.barOpenBottom : ""} />
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`${styles.mobile} ${open ? styles.mobileOpen : ""}`}
        hidden={!open}
      >
        {LINKS.map(([label, href]) => (
          <a key={href} href={href} onClick={close} className="display">{label}</a>
        ))}
        <a href="#book" onClick={close} className="btn">Book a call</a>
      </nav>
    </header>
  );
}
