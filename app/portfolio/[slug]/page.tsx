import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PhotoGallery } from "@/components/photo-gallery";
import { JsonLd } from "@/components/json-ld";
import { Page } from "@/components/page";
import { coupleName, findStory, nextStory, stories, storyHref } from "@/content/stories";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { breadcrumbData, photosIn, storyData } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.id }));
}

async function storyFrom(params: PageProps<"/portfolio/[slug]">["params"]) {
  const story = findStory((await params).slug);
  if (!story) notFound();
  return story;
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const story = await storyFrom(params);
  return pageMetadata({
    title: `${coupleName(story)}, photographed by ${site.photographer}`,
    description: `${photosIn(story.media).length} photos of ${coupleName(story)} by ${site.photographer}, elopement and wedding photographer based in ${site.city}.`,
    path: storyHref(story),
  });
}

export default async function ProjectPage({ params }: PageProps<"/portfolio/[slug]">) {
  const story = await storyFrom(params);
  const next = nextStory(story);

  return (
    <Page title={coupleName(story)}>
      <JsonLd data={storyData(story)} />
      <JsonLd
        data={breadcrumbData([
          { name: "Portfolio", path: "/portfolio" },
          { name: coupleName(story), path: storyHref(story) },
        ])}
      />
      <div className="col-span-12">
        <PhotoGallery items={story.media} />
      </div>
      <nav
        aria-label="Couples"
        className="col-span-12 mt-(--section) flex justify-between gap-6 font-display text-display-sm"
      >
        <Link href="/portfolio" className="link-underline">
          All couples
        </Link>
        <Link href={storyHref(next)} className="link-underline">
          Next couple
        </Link>
      </nav>
    </Page>
  );
}
