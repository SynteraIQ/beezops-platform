import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "../../../components/site-footer";
import { SiteHeader } from "../../../components/site-header";
import { formatPublishedOn, getPost, getPosts } from "../../../content/blog";
import { brand } from "../../../content/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return {};
  }
  return {
    title: `${post.title} | ${brand.name}`,
    description: post.summary,
    openGraph: { title: post.title, description: post.summary, type: "article", publishedTime: post.publishedOn },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main className="section blog-page">
        <article className="container article">
          <a className="article-back" href="/blog">
            <span aria-hidden="true">←</span> All posts
          </a>
          <p className="mono post-date">
            {formatPublishedOn(post.publishedOn)} · {post.author}
          </p>
          <h1 className="blog-title">{post.title}</h1>
          <p className="article-summary">{post.summary}</p>
          {post.sections.map((section, position) => (
            <section className="article-section" key={section.heading ?? position}>
              {section.heading ? <h2>{section.heading}</h2> : null}
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <div className="article-cta">
            <p>Building something with AI and want to move fast safely?</p>
            <a className="button" href="/#contact">
              Talk to us <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
