import Link from "next/link";
import { Page } from "@/components/page";
import { inquiryPath, photoUsePath, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Photo use and copyright",
  description: `Copyright in the photographs on this site and how to ask ${site.photographer} for permission to use one.`,
  path: photoUsePath,
});

export default function PhotoUsePage() {
  return (
    <Page title="Photo use">
      <div className="col-span-12 flex max-w-[56ch] flex-col gap-4 text-pretty">
        <p>
          All photographs on this site are {site.copyright}. Please don&rsquo;t copy, publish or edit them without
          permission.
        </p>
        <p>
          To ask about using a photo,{" "}
          <Link href={inquiryPath} className="underline underline-offset-2">
            get in touch
          </Link>
          .
        </p>
      </div>
    </Page>
  );
}
