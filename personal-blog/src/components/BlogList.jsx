import BlogCard from "./BlogCard";

export default function BlogList({ posts }) {
  if (posts.length === 0) {
    return <p style={{ textAlign: "center" }}>No posts found.</p>;
  }
  return (
    <section className="blog-list" aria-live="polite">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </section>
  );
}