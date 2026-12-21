import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/page";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Page title="Page not found">
      <div className="col-span-12 flex flex-col items-start gap-4 font-display text-display-sm">
        <Link href="/" className="link-underline">
          Homepage
        </Link>
        <Link href="/portfolio" className="link-underline">
          Portfolio
        </Link>
        <Link href="/packages" className="link-underline">
          Packages
        </Link>
      </div>
    </Page>
  );
}
