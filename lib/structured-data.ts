import type { Media, Package, Photo, Post, Story } from "@/content/cms";
import { packages } from "@/content/packages";
import { postHref } from "@/content/posts";
import { coupleName, storyHref } from "@/content/stories";
import photoVariantLoader from "./image-loader";
import { photoUsePath, site } from "./site";

const businessId = `${site.url}/#business`;
const photographerId = `${site.url}/#photographer`;
const websiteId = `${site.url}/#website`;
const context = "https://schema.org";

export function absoluteUrl(path: string) {
  return new URL(path, site.url).href;
}

export function photoUrl(photo: Photo) {
  return absoluteUrl(photoVariantLoader({ src: photo.src, width: 1920 }));
}

export function photosIn(media: Media[]) {
  return media.filter((item) => item.kind === "photo");
}

function priceRange() {
  const prices = packages.map((item) => item.price);
  return `DKK ${Math.min(...prices)} to ${Math.max(...prices)}`;
}

const creator = {
  "@type": "Person",
  "@id": photographerId,
  name: site.photographer,
  url: absoluteUrl("/about"),
};

function photographer(portrait?: Photo, otherWork?: string | null) {
  return {
    "@type": "Person",
    "@id": photographerId,
    name: site.photographer,
    jobTitle: "Elopement and wedding photographer",
    url: absoluteUrl("/about"),
    worksFor: { "@id": businessId },
    ...(portrait && { image: photoUrl(portrait) }),
    ...(otherWork && { sameAs: [otherWork] }),
  };
}

function offer(item: Package) {
  return {
    "@type": "Offer",
    name: item.name,
    price: item.price,
    priceCurrency: "DKK",
    url: absoluteUrl("/packages"),
    itemOffered: {
      "@type": "Service",
      name: `${item.name} wedding photography`,
      description: item.description,
      provider: { "@id": businessId },
    },
  };
}

function imageObject(photo: Photo) {
  return {
    "@type": "ImageObject",
    contentUrl: photoUrl(photo),
    ...(photo.alt && { caption: photo.alt }),
    creator,
    creditText: site.name,
    copyrightNotice: site.copyright,
    license: absoluteUrl(photoUsePath),
    acquireLicensePage: absoluteUrl(photoUsePath),
  };
}

export function homeData(cover: Photo) {
  return {
    "@context": context,
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: site.name,
        alternateName: site.wordmark,
        description: site.description,
        url: site.url,
        logo: absoluteUrl("/apple-icon.png"),
        image: photoUrl(cover),
        email: site.email,
        priceRange: priceRange(),
        address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "DK" },
        areaServed: { "@type": "City", name: site.city },
        founder: { "@id": photographerId },
        ...(site.instagram && { sameAs: [site.instagram] }),
      },
      photographer(),
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: site.name,
        alternateName: site.wordmark,
        url: site.url,
        inLanguage: "en",
        publisher: { "@id": businessId },
      },
    ],
  };
}

export function aboutData(portrait: Photo, otherWork: string | null) {
  return {
    "@context": context,
    "@type": "ProfilePage",
    url: absoluteUrl("/about"),
    mainEntity: photographer(portrait, otherWork),
  };
}

export function packagesData() {
  return {
    "@context": context,
    "@type": "OfferCatalog",
    name: `Wedding photography packages in ${site.city}`,
    url: absoluteUrl("/packages"),
    itemListElement: packages.map(offer),
  };
}

export function storyData(story: Story) {
  return {
    "@context": context,
    "@type": "ImageGallery",
    name: coupleName(story),
    url: absoluteUrl(storyHref(story)),
    dateModified: story.updatedAt,
    creator,
    image: photosIn(story.media).map(imageObject),
  };
}

export function postData(post: Post) {
  return {
    "@context": context,
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: photoUrl(post.cover),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: "en",
    mainEntityOfPage: absoluteUrl(postHref(post)),
    author: creator,
    publisher: { "@type": "Organization", "@id": businessId, name: site.name, logo: absoluteUrl("/apple-icon.png") },
  };
}

export function breadcrumbData(trail: { name: string; path: string }[]) {
  return {
    "@context": context,
    "@type": "BreadcrumbList",
    itemListElement: trail.map((step, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: step.name,
      item: absoluteUrl(step.path),
    })),
  };
}
