
"use client";
import { useState } from "react";
import styles from "./page.module.css";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const handleSubmit = (e) => { e.preventDefault(); alert("Subscribed!"); setEmail(""); };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Stay Inspired</h2>
        <p className={styles.description}>Get the latest articles delivered to your inbox.</p>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" required className={styles.input} />
          <button type="submit" className={styles.button}>Subscribe</button>
        </form>
      </div>
    </section>
  );
}

