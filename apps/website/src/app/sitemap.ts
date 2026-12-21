import type { MetadataRoute } from "next";
import { getPosts } from "../content/blog";
import { hirePages } from "../content/hire";
import { brand } from "../content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/hire", "/start", "/blog", "/privacy"].map((path) => ({ url: `${brand.url}${path}` }));
  const roles = hirePages.map((page) => ({ url: `${brand.url}/hire/${page.roleSlug}` }));
  const posts = getPosts().map((post) => ({ url: `${brand.url}/blog/${post.slug}`, lastModified: post.publishedOn }));
  return [...pages, ...roles, ...posts];
}
