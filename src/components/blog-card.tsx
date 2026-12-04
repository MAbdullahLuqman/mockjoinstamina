import Link from "next/link";
import type { blogPosts } from "@/lib/blog";

type BlogPost = (typeof blogPosts)[number];

export function BlogCard({ post }: { post: BlogPost }) {
  return <article className="blog-card"><Link href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}><img src={post.image} alt={post.imageAlt} width="640" height="480" /><div className="blog-card-body"><div className="blog-card-meta"><span>{post.category}</span><time dateTime={post.date}>December 5, 2026</time></div><h3>{post.title}</h3><p>{post.description}</p><span className="blog-read">Read article <span aria-hidden="true">↗</span></span></div></Link></article>;
}
