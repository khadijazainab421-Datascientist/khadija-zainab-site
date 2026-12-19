import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { getArticles, pad, site, SITE_URL } from "@/lib/content";
import { personJsonLd } from "@/lib/seo";

const display = localFont({
  src: [
    { path: "./fonts/inter-tight-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/inter-tight-latin-700-normal.woff2", weight: "700" },
    { path: "./fonts/inter-tight-latin-800-normal.woff2", weight: "800" },
    { path: "./fonts/inter-tight-latin-900-normal.woff2", weight: "900" },
  ],
  variable: "--font-display",
  display: "swap",
});
const serif = localFont({
  src: [
    { path: "./fonts/source-serif-4-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/source-serif-4-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/source-serif-4-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/source-serif-4-latin-600-italic.woff2", weight: "600", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});
const mono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.name}: Data Science, Cybersecurity & Technology | ${site.publication}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.publication,
  authors: [{ name: site.name, url: `${SITE_URL}/about/` }],
  creator: site.name,
  keywords: ["Khadija Zainab", "data science", "cybersecurity", "machine learning", "phishing detection", "intrusion detection", "Python", "SQL", "Power BI", "Pakistan"],
  alternates: { canonical: "/", types: { "application/rss+xml": [{ url: "/feed.xml", title: `${site.publication} RSS` }] } },
  openGraph: {
    type: "website", siteName: `${site.publication} · ${site.name}`, locale: "en_GB", url: "/",
    title: `${site.name}: ${site.publication}`, description: site.description,
    images: [{ url: "/og/default.png", width: 1200, height: 630, alt: site.publication }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#eee8de", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const latest = getArticles()[0];
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Masthead issueLabel={latest ? `Issue ${pad(latest.issue)}` : "Issue 01"} />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={personJsonLd()} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.publication, url: `${SITE_URL}/`, author: { "@id": `${SITE_URL}/#person` }, inLanguage: "en" }} />
      </body>
    </html>
  );
}
