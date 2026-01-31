import styles from "./page.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.background}>
        <img src="/images/hero-blog.jpg" alt="Hero" className={styles.bgImage} />
        <div className={styles.overlay} />
      </div>
      <div className={styles.content}>
        <p className={styles.label}>Welcome to TheBlog</p>
        <h1 className={styles.title}>Stories, Ideas & Inspiration</h1>
        <p className={styles.description}>
          Discover thoughtful articles on lifestyle, travel, creativity, and personal growth.
        </p>
        <a href="#latest-posts" className={styles.button}>Explore Articles</a>
      </div>
    </section>
  );
}
