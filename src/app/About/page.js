import styles from "./page.module.css";

export default function About() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.label}>About Us</p>
          <h1 className={styles.title}>Our Story</h1>
        </div>
        <div className={styles.card}>
          <p>TheBlog started as a simple idea: create a space where thoughtful writing meets beautiful design.</p>
          <p>Our team covers productivity, wellness, travel, and food with authenticity.</p>
        </div>
        <div className={styles.values}>
          <div className={styles.value}><div className={styles.emoji}>✨</div><h3>Authenticity</h3><p>Real stories</p></div>
          <div className={styles.value}><div className={styles.emoji}>📖</div><h3>Clarity</h3><p>Simple writing</p></div>
          <div className={styles.value}><div className={styles.emoji}>💡</div><h3>Inspiration</h3><p>Positive change</p></div>
        </div>
      </div>
    </section>
  );
}

