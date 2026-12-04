import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BlogCard } from "@/components/blog-card";
import { blogPosts } from "@/lib/blog";
import { JsonLd, pageMetadata, siteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find(item => item.slug === slug);
  if (!post) return {};
  return pageMetadata(`/blog/${slug}`, `${post.title} | Stamina Blog`, post.description);
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find(item => item.slug === slug);
  if (!post) notFound();
  return <main className="blog-article-page"><JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description, image: `${siteUrl}${post.image}`, datePublished: post.date, dateModified: post.date, author: { "@type": "Organization", name: "Stamina Technologies Limited", url: siteUrl }, publisher: { "@type": "Organization", name: "Stamina Technologies Limited", url: siteUrl }, mainEntityOfPage: `${siteUrl}/blog/${post.slug}` }} /><article><header className="blog-article-header container"><Link href="/blog" className="blog-back">← All articles</Link><div className="blog-article-meta"><span>{post.category}</span><time dateTime={post.date}>December 5, 2026</time><span>{post.readingTime}</span></div><h1>{post.title}</h1><p>{post.description}</p></header><div className="blog-cover container"><img src={post.image} alt={post.imageAlt} width="1200" height="800" /></div><div className="blog-prose">{post.sections.map(section => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>)}<div className="blog-article-cta"><h2>Keep moving toward your next race</h2><p>Build a plan around your goal, fitness and real weekly schedule.</p><Link href={post.relatedHref}>{post.relatedLabel} ↗</Link></div></div></article><section className="blog-related container"><div className="blog-list-heading"><h2>Keep reading</h2><Link href="/blog">View all articles ↗</Link></div><div className="blog-grid">{blogPosts.filter(item => item.slug !== post.slug).slice(0, 3).map(item => <BlogCard post={item} key={item.slug} />)}</div></section></main>;
}
