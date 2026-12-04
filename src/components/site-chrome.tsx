"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { appStore, playStore, smartDownload } from "@/lib/site";

const asset = (name: string) => `/stamina-assets/${name}`;

export function Logo() {
  return <Link href="/" className="logo" aria-label="Stamina home"><img src={asset("IEzHi4QSc4zI0nTe8E6tQpSwpA.svg")} alt="Stamina" width="129" height="26" /></Link>;
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => { setHidden(false); }, [pathname]);
  useEffect(() => {
    let previousY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 80 || document.querySelector(".mobile-menu[open]")) setHidden(false);
      else if (y > previousY + 2) setHidden(true);
      else if (y < previousY - 2) setHidden(false);
      previousY = y;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <header className={`site-header${scrolled ? " is-scrolled" : ""}${hidden ? " is-hidden" : ""}`}><div className="header-inner"><Logo /><nav className="desktop-nav" aria-label="Main navigation"><Link href="/#testimonials">Testimonials</Link><Link href="/features">Features</Link><Link href="/coaches">Coaches</Link><Link href="/pricing">Pricing</Link><Link href="/faq">FAQ</Link><Link href="/about">About</Link><Link href="/support">Support</Link></nav><Link className="header-cta" href="/pricing">Get the app</Link><details className="mobile-menu"><summary aria-label="Open navigation menu"><span /><span /><span /></summary><nav aria-label="Mobile navigation"><Link href="/#testimonials">Testimonials</Link><Link href="/features">Features</Link><Link href="/coaches">Coaches</Link><Link href="/pricing">Pricing</Link><Link href="/faq">FAQ</Link><Link href="/about">About</Link><Link href="/support">Support</Link><Link href="/pricing">Get the app</Link></nav></details></div></header>;
}

export function StoreButtons() {
  return <div className="store-buttons"><a href={appStore} aria-label="Download Stamina on the App Store"><img src={asset("byW33OvBJx15En8rHvz9QUyIDg.svg")} alt="Download on the App Store" width="116" height="39" /></a><a href={playStore} aria-label="Get Stamina on Google Play"><img src={asset("3WEXAgR8Q1j6ihRQq18IOG2hQ.svg")} alt="Get it on Google Play" width="116" height="39" /></a></div>;
}

export function DownloadBox() {
  return <div className="download-box"><a href={smartDownload} aria-label="QR code that opens Stamina in the App Store or Google Play"><img src={asset("uBWLxNwszhGF2qNkZQU8efGjM.svg")} alt="QR code that opens Stamina in the App Store or Google Play" width="82" height="82" /></a><div><p>7 days free, no credit card required</p><StoreButtons /><small>4.8 ★ from 300+ App Store reviews</small></div></div>;
}

export function BottomCta() {
  return <section className="bottom-cta" id="download"><div className="container"><h2>Your first week is on us</h2><p>Get a plan built around your race, your fitness and your week.</p><DownloadBox /><div className="bottom-phones" aria-label="Stamina app training screens"><img src={asset("84dpojzDzbRVonVS3QV6ra32KE.png")} alt="Structured run workout with coach notes" loading="lazy" /><img src={asset("p0WpL6RtVQr1gySoYBgfk7eH9A.png")} alt="Stamina training dashboard and race countdown" loading="lazy" /><img src={asset("eIK3Vc3eomWRWT9MQm4tAfmR7w.png")} alt="Triathlon race search and selection" loading="lazy" /></div></div></section>;
}

const social = [
  ["Instagram", "https://www.instagram.com/joinstamina/", "S87Bs9KE2igEAoAQK6wGY5ynxM.svg"],
  ["TikTok", "https://www.tiktok.com/@joinstamina", "wgUmHhCPNvB7ynSDP2jD8DF8klc.svg"],
  ["YouTube", "https://www.youtube.com/@joinstamina", "nQ6OXwSUQMwvurqzXmkGMNCg58.svg"],
  ["Reddit", "https://www.reddit.com/r/JoinStamina/", "OeEOWq2CkXrdVeSazEVUGVwyliQ.svg"],
  ["Facebook", "https://www.facebook.com/profile.php?id=61583727303529", "oGgOVl0oXwQtB51pkpicoIr54tc.svg"],
  ["Strava", "https://www.strava.com/clubs/joinstamina", "WQJPtJk1JYWGVsvSoUsauT5uN0.svg"],
] as const;

export function Footer() {
  return <footer className="site-footer"><div className="container"><div className="footer-top"><Logo /><div><h2>Stamina</h2><Link href="/about">About us</Link><a href="https://stamina-careers.notion.site/careers-at-stamina">Careers</a><Link href="/coaches">Meet the coaches</Link><Link href="/blog">Blog</Link><a href="https://stamina-careers.notion.site/creator-program">Creator Program</a></div><div><h2>Support</h2><a href="mailto:support@joinstamina.com">Email</a><Link href="/support">Support Centre</Link><a href="https://stamina-presskit.vercel.app/">Press Kit</a></div><div><h2>Follow us</h2><div className="social-links">{social.map(([label, href, icon]) => <a href={href} aria-label={label} key={label}><img src={asset(icon)} alt={label} width="20" height="20" /></a>)}</div></div></div><div className="footer-bottom"><span>© 2026 Stamina Technologies Limited</span><div><a href="https://www.joinstamina.com/privacy">Privacy Policy</a><a href="https://www.joinstamina.com/terms">Terms</a></div></div></div></footer>;
}
