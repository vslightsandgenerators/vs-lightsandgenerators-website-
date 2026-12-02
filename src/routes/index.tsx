import { createFileRoute } from "@tanstack/react-router";
import { Website } from "@/components/site/website";
import { business } from "@/config/business";
export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: business.siteUrl }],
    meta: [
      { title: "VS Lights & Generators | Event Lighting & Generator Power Solutions" },
      {
        name: "description",
        content:
          "Discover professional event lighting, stage illumination and generator power solutions with VS Lights & Generators. Enquire for your upcoming event.",
      },
      {
        property: "og:title",
        content: "VS Lights & Generators | Lighting Experiences. Powering Celebrations.",
      },
      {
        property: "og:description",
        content:
          "Professional event lighting and dependable generator power. Bring your vision to life with VS Lights & Generators.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Website,
});
