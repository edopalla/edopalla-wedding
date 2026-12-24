import type { MetadataRoute } from "next";
import type { Photo } from "@/content/cms";
import { about, contact, home } from "@/content/pages";
import { packages, packagesUpdatedAt } from "@/content/packages";
import { postHref, posts } from "@/content/posts";
import { stories, storyHref } from "@/content/stories";
import { photoUsePath } from "@/lib/site";
import { absoluteUrl, photosIn, photoUrl } from "@/lib/structured-data";

export const dynamic = "force-static";

function latest(dates: string[]) {
  return dates.toSorted().at(-1);
}

function entry(path: string, lastModified: string | undefined, photos: Photo[] = []) {
  return { url: absoluteUrl(path), lastModified, images: photos.map(photoUrl) };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const storiesUpdatedAt = stories.map((story) => story.updatedAt);

  return [
    entry("/", latest([home.updatedAt, ...storiesUpdatedAt]), [home.heroImage]),
    entry("/portfolio", latest(storiesUpdatedAt), stories.map((story) => story.cover)),
    ...stories.map((story) => entry(storyHref(story), story.updatedAt, photosIn(story.media))),
    entry("/packages", packagesUpdatedAt, packages.map((item) => item.photo)),
    entry("/blog", latest(posts.map((post) => post.updatedAt))),
    ...posts.map((post) => entry(postHref(post), post.updatedAt, [post.cover])),
    entry("/about", about.updatedAt, [about.photo]),
    entry("/contact", contact.updatedAt),
    entry(photoUsePath, undefined),
  ];
}
