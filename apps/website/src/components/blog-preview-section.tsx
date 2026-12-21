import { formatPublishedOn, getPosts } from "../content/blog";
import { SectionHeading } from "./section-heading";

export function BlogPreviewSection() {
  const posts = getPosts().slice(0, 3);
  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="section" id="blog">
      <div className="container">
        <SectionHeading kicker="From the blog" title="Notes on building with AI." />
        <div className="post-grid">
          {posts.map((post) => (
            <a className="post-card" key={post.slug} href={`/blog/${post.slug}`}>
              <span className="mono post-date">{formatPublishedOn(post.publishedOn)}</span>
              <h3>{post.title}</h3>
              <p>{post.summary}</p>
              <span className="post-more">
                Read the post <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
        <a className="button button-ghost blog-all" href="/blog">
          All posts
        </a>
      </div>
    </section>
  );
}
