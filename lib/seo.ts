import type { Metadata } from "next";
import { site } from "./site";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  article?: { publishedTime: string; modifiedTime: string };
};

const shareImage = { url: "/og.png", width: 1200, height: 630, alt: site.name };

export function pageMetadata({ title, description, path, article }: PageSeo): Metadata {
  const shared = { title, description, url: path, siteName: site.name, locale: "en_GB", images: [shareImage] };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: article
      ? { ...shared, type: "article", authors: [site.photographer], ...article }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  };
}
