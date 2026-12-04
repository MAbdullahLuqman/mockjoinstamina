import type { Metadata } from "next";

export const siteUrl = "https://www.joinstamina.com";
export const appStore = "https://apps.apple.com/us/app/stamina-triathlon-training/id6737915514";
export const playStore = "https://play.google.com/store/apps/details?id=com.shuowang.stamina";
export const smartDownload = "https://api.joinstamina.com/app";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Stamina", type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
