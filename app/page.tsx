import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Packages } from "@/components/sections/packages";
import { Portfolio } from "@/components/sections/portfolio";
import { home } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { homeData } from "@/lib/structured-data";

const title = `${site.city} elopement & wedding photographer | ${site.wordmark}`;

export const metadata: Metadata = {
  ...pageMetadata({ title, description: site.description, path: "/" }),
  title: { absolute: title },
};

export default function Home() {
  return (
    <main>
      <JsonLd data={homeData(home.heroImage)} />
      <Hero />
      <Portfolio />
      <Packages />
      <About />
      <Contact />
    </main>
  );
}
