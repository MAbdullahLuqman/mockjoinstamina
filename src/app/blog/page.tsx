import type { Metadata } from "next";
import { BlogSearch } from "@/components/blog-search";
import { JsonLd, pageMetadata, siteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/blog", "Triathlon Training Blog | Stamina", "Practical swim, bike and run training ideas from Stamina. Explore race goals, weekly scheduling and progress in four guides.");

export default function Blog() {
  return <main className="blog-page"><JsonLd data={{ "@context": "https://schema.org", "@type": "Blog", name: "Stamina Blog", description: "Triathlon training ideas from Stamina", url: `${siteUrl}/blog` }} /><section className="blog-hero"><div className="blog-grid-lines" aria-hidden="true" /><div className="blog-doodle blog-doodle-left" aria-hidden="true" /><div className="blog-doodle blog-doodle-right" aria-hidden="true" /><span className="floating-tag tag-left-one">✦ Creative training</span><span className="floating-tag tag-left-two">✦ Swim · Bike · Run</span><span className="floating-tag tag-right-one">✦ Your next race</span><div className="blog-hero-copy"><span className="blog-pill">✦ STAMINA STORIES ✦</span><h1>TRAIN SMARTER.<br />GO FURTHER.</h1><p>Ideas, stories and practical guidance for every swim, ride and run on the way to your next finish line.</p></div><div className="blog-float-card float-card-left"><span>TRAINING LIFE</span><strong>A plan for the week you actually have</strong><small>Make every session count</small></div><div className="blog-float-card float-card-right"><span>RACE GOALS</span><strong>From first Sprint to the long course</strong><small>Find your next start line</small></div><span className="blog-sun" aria-hidden="true" /></section><div className="container blog-main"><BlogSearch /></div></main>;
}
