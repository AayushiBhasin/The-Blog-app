
"use client";
import { useState } from "react";
import styles from "./page.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const handleSubmit = (e) => { e.preventDefault(); alert("Message sent!"); setFormData({ name: "", email: "", message: "" }); };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.label}>Get In Touch</p>
          <h1 className={styles.title}>Contact Us</h1>
        </div>
        <div className={styles.grid}>
          <div className={styles.formCard}>
            <h2>Send a Message</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}><label>Name</label><input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required /></div>
              <div className={styles.field}><label>Email</label><input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required /></div>
              <div className={styles.field}><label>Message</label><textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required rows={5} /></div>
              <button type="submit" className={styles.button}>Send Message</button>
            </form>
          </div>
          <div className={styles.info}>
            <div className={styles.infoItem}><div className={styles.icon}>📧</div><div><h3>Email</h3><p>hello@theblog.com</p></div></div>
            <div className={styles.infoItem}><div className={styles.icon}>📍</div><div><h3>Location</h3><p>San Francisco, CA</p></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

