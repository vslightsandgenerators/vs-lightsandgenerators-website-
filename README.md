# VS Lights & Generators

Cinematic single-page event lighting and power website. React 19, TanStack Start, TypeScript, Tailwind v4, GSAP ScrollTrigger and Motion. Enquiries go directly to the business WhatsApp number.

## Development

Install Bun, then run `bun install` and `bun run dev`. Tests: `bun run test`. Production build: `bun run build`. Lovable maintains the development server and checks builds automatically in the editor.

## Business configuration

Edit `src/config/business.ts` to configure verified phone, WhatsApp, email, address, service locations, the header and footer logo, services, equipment and gallery. Contact links remain hidden until configured. Upload business media with the Lovable Assets CLI and import its `.asset.json` pointer URL.

Generated images are original demonstration visuals, not completed client projects. Equipment photos are illustrative, not an inventory catalogue. Testimonials are intentionally omitted until genuine reviews are supplied. Proposed services and FAQ answers need owner confirmation.

## Enquiries

The browser validates the form and opens a prefilled chat using the WhatsApp number in `src/config/business.ts`. Visitors tap **Send** in WhatsApp to deliver the enquiry. The form requires a configured WhatsApp number only.

## Animation and accessibility

The homepage opens with a reversible scroll sequence that lights up the venue photo from left to right and sweeps across it before the brand reveal. Reduced motion displays the still photo and the finale links together. Gallery supports filtering, a focus-managed lightbox, arrow keys, mobile swipes and native full-screen viewing where supported.

The lighting show's photographic backdrop was found on the [Eventinterface Pinterest board](https://www.pinterest.com/eventinterface/lights-shows-and-projection-mapping/). The website uses a restored and sharpened version of the [same stage photo published by RME](https://rme-audio.de/de_artist-story/eurovision-song-contest.html) as a venue reference.

## Deployment

The application build targets Lovable's edge runtime through TanStack Start. External deployments require a compatible TanStack Start adapter. Verify the WhatsApp link on the deployed site.

The site serves `/robots.txt` and `/sitemap.xml` using the hostname that serves the request. The sitemap lists the homepage. After confirming the production domain, add its canonical URL, structured data using verified business details, and any supplied GA4 or Search Console identifiers.
