import BlogDetail from "../../components/BlogDetail/page";

const blogPosts = [
  {
    id: "1",
    title: "The Art of Mindful Productivity",
    image: "/images/blog-1.jpg",
    category: "Productivity",
    date: "Jan 15, 2026",
    author: "Sarah Mitchell",
    content: "<p>This is the full blog content for productivity.</p>",
  },
  {
    id: "2",
    title: "Exploring Hidden Gems in the Mountains",
    image: "/images/blog-2.jpg",
    category: "Travel",
    date: "Jan 10, 2026",
    author: "James Chen",
    content: "<p>This is the mountain travel blog.</p>",
  },
  {
    id: "3",
    title: "Simple Recipes for Busy Weeknights",
    image: "/images/blog-3.jpg",
    category: "Food",
    date: "Jan 8, 2026",
    author: "Emma Rodriguez",
    content: "<p>This is the food recipe blog.</p>",
  },
];

export default async function BlogPage({ params }) {
  const { id } = await params; // ✅ unwrap params

  const post = blogPosts.find((b) => b.id === id);

  if (!post) {
    return <h1>Blog not found</h1>;
  }

  return <BlogDetail post={post} />;
}
