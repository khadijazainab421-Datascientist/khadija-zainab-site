import type { Metadata } from "next";
import { site, SITE_URL } from "./content";

export function pageMeta({ title, description, path, image, type = "website", publishedTime, modifiedTime, tags }: {
  title?: string; description?: string; path: string; image?: string; type?: "website" | "article" | "profile";
  publishedTime?: string; modifiedTime?: string; tags?: string[];
}): Metadata {
  const desc = description || site.description;
  const og = image || "/og/default.png";
  return {
    // Leave title out when there is none, so the layout's default title applies.
    ...(title ? { title } : {}),
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: title ? `${title} | ${site.publication}` : `${site.name}: ${site.publication}`,
      description: desc,
      siteName: `${site.publication} · ${site.name}`,
      images: [{ url: og, width: 1200, height: 630 }],
      locale: "en_GB",
      ...(type === "article" ? { publishedTime, modifiedTime, authors: [`${SITE_URL}/about/`], tags } : {}),
    },
    twitter: { card: "summary_large_image", title: title || site.name, description: desc, images: [og] },
  };
}

export function personJsonLd() {
  const sameAs = [site.socials.linkedin, site.socials.github, site.socials.instagram, site.socials.facebook].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: site.name,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/og/default.png`,
    jobTitle: "Data Science Student",
    description: site.description,
    alumniOf: { "@type": "CollegeOrUniversity", name: "Virtual University of Pakistan" },
    address: { "@type": "PostalAddress", addressLocality: "Wah Cantonment", addressRegion: "Punjab", addressCountry: "PK" },
    knowsAbout: ["Data Science", "Machine Learning", "Cybersecurity", "Python", "SQL", "Power BI", "Data Analysis", "Network Intrusion Detection", "Phishing Detection"],
    sameAs,
  };
}

