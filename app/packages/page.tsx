import { JsonLd } from "@/components/json-ld";
import { PackageList } from "@/components/package-list";
import { Page } from "@/components/page";
import { TextSection } from "@/components/text-section";
import {
  bookingPhoto,
  bookingSteps,
  formatDkk,
  includedInEveryPackage,
  packages,
  questions,
  questionsPhoto,
} from "@/content/packages";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { packagesData } from "@/lib/structured-data";

const startingPrice = Math.min(...packages.map((item) => item.price));

export const metadata = pageMetadata({
  title: `${site.city} wedding photography packages and prices`,
  description: `${site.city} wedding and elopement photography from ${formatDkk(startingPrice)} for a City Hall ceremony, up to the full day. Compare prices, hours and photos.`,
  path: "/packages",
});

export default function PackagesPage() {
  return (
    <Page title="Wedding photography packages">
      <JsonLd data={packagesData()} />
      <PackageList />

      <TextSection id="included" title="Included">
        <ul className="flex flex-col gap-3 font-display text-display-sm">
          {includedInEveryPackage.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </TextSection>

      <TextSection id="booking" title="How booking works" photo={bookingPhoto}>
        <ol className="flex flex-col gap-8">
          {bookingSteps.map((step) => (
            <li key={step.title} className="flex flex-col gap-2">
              <h3 className="font-display text-display-sm">{step.title}</h3>
              <p className="max-w-[56ch] text-pretty">{step.text}</p>
            </li>
          ))}
        </ol>
      </TextSection>

      <TextSection id="questions" title="Questions" photo={questionsPhoto}>
        <dl className="flex flex-col gap-8">
          {questions.map((item) => (
            <div key={item.question} className="flex flex-col gap-2">
              <dt className="font-display text-display-sm">{item.question}</dt>
              <dd className="max-w-[56ch] text-pretty">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </TextSection>
    </Page>
  );
}
