
import BlogCard from "../BlogCard/page";
import styles from "./page.module.css";

const blogPosts = [
  { id: "1", title: "The Art of Mindful Productivity", excerpt: "Discover how slowing down can help you accomplish more.", image: "/images/blog-1.jpg", category: "Productivity", date: "Jan 15, 2026", author: "Sarah Mitchell" },
  { id: "2", title: "Exploring Hidden Gems in the Mountains", excerpt: "A journey through breathtaking trails.", image: "/images/blog-2.jpg", category: "Travel", date: "Jan 10, 2026", author: "James Chen" },
  { id: "3", title: "Simple Recipes for Busy Weeknights", excerpt: "Delicious meals in under 30 minutes.", image: "/images/blog-3.jpg", category: "Food", date: "Jan 8, 2026", author: "Emma Rodriguez" },
];

export default function BlogGrid() {
  return (
    <section id="latest-posts" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.label}>Latest Articles</p>
          <h2 className={styles.title}>Fresh Stories & Insights</h2>
        </div>
        <div className={styles.grid}>
          {blogPosts.map((post) => <BlogCard key={post.id} {...post} />)}
        </div>
      </div>
    </section>
  );
}
