import type { Metadata } from "next";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { formatPublishedOn, getPosts } from "../../content/blog";
import { brand } from "../../content/site";

export const metadata: Metadata = {
  title: `Blog | ${brand.name}`,
  description: `Notes from ${brand.name} on building products with AI, quickly and safely.`,
};

export default function BlogIndexPage() {
  const posts = getPosts();

  return (
    <>
      <SiteHeader />
      <main className="section blog-page">
        <div className="container blog-container">
          <p className="kicker">
            <span className="kicker-line" />
            Blog
          </p>
          <h1 className="blog-title">Notes on building with AI.</h1>
          {posts.length === 0 ? (
            <p className="section-lede">The first posts are on their way.</p>
          ) : (
            <div className="post-list">
              {posts.map((post) => (
                <a className="post-row" key={post.slug} href={`/blog/${post.slug}`}>
                  <span className="mono post-date">{formatPublishedOn(post.publishedOn)}</span>
                  <h2>{post.title}</h2>
                  <p>{post.summary}</p>
                </a>
              ))}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
