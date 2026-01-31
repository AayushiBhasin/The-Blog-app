
import Link from "next/link";
import styles from "./page.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>The<span>Blog</span></Link>
          <p className={styles.copyright}>© 2026 TheBlog. All rights reserved.</p>
        </div>
        <div className={styles.links}>
          <Link href="/">Home</Link>
          <Link href="/About">About</Link>
          <Link href="/Contact">Contact</Link>
        </div>
        <div className={styles.social}>
          <a href="#">𝕏</a>
          <a href="#">in</a>
          <a href="#">f</a>
        </div>
      </div>
    </footer>
  );
}
