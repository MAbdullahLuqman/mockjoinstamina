import type { Metadata } from "next";
import { Header, Footer } from "@/components/site-chrome";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL("https://www.joinstamina.com") };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}<Footer /></body></html>;
}
