
import Link from "next/link";
import styles from "./page.module.css";

export default function BlogCard({ id, title, excerpt, image, category, date, author }) {
  return (
    <article className={styles.card}>
      <Link href={`/blog/${id}`} className={styles.imageLink}>
        <img src={image} alt={title} className={styles.image} />
      </Link>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.category}>{category}</span>
          <span className={styles.date}>{date}</span>
        </div>
        <Link href={`/blog/${id}`}><h3 className={styles.title}>{title}</h3></Link>
        <p className={styles.excerpt}>{excerpt}</p>
        <div className={styles.footer}>
          <span className={styles.author}>By {author}</span>
          <Link href={`/blogs/${id}`} className={styles.readMore}>Read More →</Link>
        </div>
      </div>
    </article>
  );
}
