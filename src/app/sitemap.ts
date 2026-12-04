import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { blogPosts } from "@/lib/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...[["/", 1, "weekly"], ["/features", .9, "monthly"], ["/coaches", .8, "monthly"], ["/pricing", .9, "weekly"], ["/faq", .8, "monthly"], ["/about", .7, "monthly"], ["/support", .7, "monthly"], ["/blog", .8, "weekly"]].map(([path, priority, changeFrequency]) => ({ url: `${siteUrl}${path}`, priority: priority as number, changeFrequency: changeFrequency as "weekly" | "monthly" })), ...blogPosts.map(post => ({ url: `${siteUrl}/blog/${post.slug}`, priority: .6, changeFrequency: "monthly" as const, lastModified: post.date }))];
}
