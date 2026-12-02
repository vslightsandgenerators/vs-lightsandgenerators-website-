import { createFileRoute } from "@tanstack/react-router";
import { Website } from "@/components/site/website";
import { business } from "@/config/business";

const homepageTitle = `Event Lighting & Generator Rental in Pune | ${business.name}`;
const homepageDescription = `Wedding and stage lighting, Sharpy and LED lights, and event generator rentals in Pune. Get a quote from ${business.name} in Uruli Kanchan.`;

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: business.siteUrl }],
    meta: [
      { title: homepageTitle },
      { name: "description", content: homepageDescription },
      { property: "og:title", content: homepageTitle },
      { property: "og:description", content: homepageDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Website,
});
