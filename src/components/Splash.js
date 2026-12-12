"use client";

import { useEffect } from "react";
import Image from "next/image";
import logo from "../../public/logo-cream.png.webp";
import styles from "./Splash.module.css";

const DURATION = 2100;

export default function Splash() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.splash !== "play") return;
    const finish = () => { root.dataset.splash = "done"; };
    const timer = setTimeout(finish, DURATION);
    window.addEventListener("pointerdown", finish, { once: true });
    window.addEventListener("keydown", finish, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
    };
  }, []);

  return (
    <div className={styles.splash} aria-hidden="true">
      <div className={styles.content}>
        <Image src={logo} alt="" width={64} height={64} priority className={styles.mark} />
        <span className={styles.line} />
        <span className={styles.nameMask}>
          <span className={`display ${styles.name}`}>Xander Cayetano</span>
        </span>
      </div>
    </div>
  );
}
