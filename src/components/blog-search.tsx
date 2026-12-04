"use client";

import { useState } from "react";
import { searchBlogPosts } from "@/lib/blog";
import { BlogCard } from "@/components/blog-card";

export function BlogSearch() {
  const [query, setQuery] = useState("");
  const visible = searchBlogPosts(query);
  return <><form className="blog-search" role="search" onSubmit={event => event.preventDefault()}><label className="sr-only" htmlFor="article-search">Search articles</label><input id="article-search" type="search" placeholder="Search articles..." value={query} onChange={event => setQuery(event.target.value)} /><button type="submit" aria-label="Search articles"><span aria-hidden="true">⌕</span></button></form><section className="blog-list" aria-live="polite"><div className="blog-list-heading"><h2>{query ? "Search results" : "Most viewed"}</h2><span>{visible.length} {visible.length === 1 ? "article" : "articles"}</span></div>{visible.length ? <div className="blog-grid">{visible.map(post => <BlogCard post={post} key={post.slug} />)}</div> : <p className="blog-empty">No articles match that search. Try “swim”, “race”, “schedule” or “pace”.</p>}</section></>;
}
