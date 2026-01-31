import Link from "next/link";
import styles from "./page.module.css";

export default function BlogDetail({ post }) {
  if (!post) return <div className={styles.notFound}><h1>Not Found</h1><Link href="/">← Back</Link></div>;

  return (
    <article className={styles.article}>
      <div className={styles.hero}>
        <img src={post.image} alt={post.title} className={styles.heroImage} />
        <div className={styles.heroOverlay} />
      </div>
      <div className={styles.container}>
        <div className={styles.card}>
          <Link href="/" className={styles.backLink}>← Back to all posts</Link>
          <span className={styles.category}>{post.category}</span>
          <h1 className={styles.title}>{post.title}</h1>
          <div className={styles.meta}><span>👤 {post.author}</span><span>📅 {post.date}</span></div>
        </div>
      </div>
      <div className={styles.content} dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}
