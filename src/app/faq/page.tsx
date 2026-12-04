import Link from "next/link";
import type { Metadata } from "next";
import { BottomCta } from "@/components/site-chrome";
import { faqs } from "@/lib/content";
import { JsonLd, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("/faq", "FAQ | Stamina Triathlon Training App", "Answers about Stamina's adaptive triathlon training plans, coaches, compatible devices, pricing and support.");

export default function FAQ() {
  return <main><JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }} /><section className="page-hero light-hero faq-hero"><div className="container"><span className="eyebrow">GOOD QUESTIONS, CLEAR ANSWERS</span><h1>Frequently asked <em>questions</em></h1><p>Everything you need to know about Stamina. Find answers to the most common questions below.</p></div></section><section className="faq-section section-pad"><div className="container faq-grid"><div className="faq-aside"><span className="eyebrow">HERE TO HELP</span><h2>Find your answer.<br /><em>Find your rhythm.</em></h2><p>Still need a hand? Our team is ready to help.</p><Link className="inline-link" href="/support">Visit the Support Centre ↗</Link></div><div className="accordion">{faqs.map(({ question, answer }, i) => <details key={question} open={i === 0}><summary><span>{question}</span><span className="accordion-icon" aria-hidden="true">+</span></summary><p>{question.startsWith("I want to learn more") ? <>Visit the <Link href="/support">Stamina Support Centre</Link> or email <a href="mailto:support@joinstamina.com">support@joinstamina.com</a>.</> : answer}</p></details>)}</div></div></section><section className="faq-more"><div className="container"><h2>Ready to get moving?</h2><p>See <Link href="/features">how the app works</Link>, meet <Link href="/coaches">the coaches</Link>, or compare <Link href="/pricing">monthly and annual plans</Link>.</p></div></section><BottomCta /></main>;
}
