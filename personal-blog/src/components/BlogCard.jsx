export default function BlogCard({ post }) {
  return (
    <article className="blog-card" tabIndex="0" aria-label={`Blog post titled ${post.title}`}>
      <img src={post.image} alt={post.title} />
      <div className="blog-card-content">
        <h2 className="blog-card-title">{post.title}</h2>
        <p className="blog-card-desc">{post.description}</p>
        <time className="blog-card-date" dateTime={post.date}>
          {new Date(post.date).toLocaleDateString()}
        </time>
      </div>
    </article>
  );
}