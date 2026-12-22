import type { PortableTextBlock } from "@portabletext/react";
import data from "./cms.json";

export type Photo = {
  kind: "photo";
  src: string;
  width: number;
  height: number;
  alt: string;
  position: string;
};

export type Video = { kind: "video"; src: string; alt: string };

export type Media = Photo | Video;

export type Story = {
  id: string;
  updatedAt: string;
  partners: [string, string];
  cover: Photo;
  media: Media[];
};

export type Package = {
  updatedAt: string;
  name: string;
  price: number;
  photoCount: string | null;
  duration: string | null;
  description: string;
  photo: Photo;
};

export type Gallery = { _type: "gallery"; _key: string; items: Media[] };

export type PostBody = (PortableTextBlock | Gallery)[];

export type Post = {
  title: string;
  slug: string;
  updatedAt: string;
  publishedAt: string;
  excerpt: string;
  cover: Photo;
  body: PostBody;
};

type Cms = {
  settings: {
    title: string;
    wordmark: string;
    photographer: string;
    city: string;
    email: string;
    instagram: string | null;
    description: string;
  };
  home: { updatedAt: string; heroImage: Photo; heroImageMobile: Photo | null; heroTitle: string; featured: Story[] };
  stories: Story[];
  packages: Package[];
  packagesPage: {
    updatedAt: string;
    additionalHourPrice: number | null;
    included: string[];
    steps: { title: string; text: string }[];
    questions: { question: string; answer: string }[];
    bookingPhoto: Photo | null;
    questionsPhoto: Photo | null;
  };
  posts: Post[];
  about: {
    updatedAt: string;
    photo: Photo;
    statement: string;
    intro: PortableTextBlock[];
    otherWork: string | null;
    approach: PortableTextBlock[];
    widePhoto: Photo | null;
    facts: { label: string; value: string }[];
  };
  contact: { updatedAt: string; title: string; intro: string | null; photo: Photo | null };
};

export const cms = data as unknown as Cms;
