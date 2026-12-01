# VS Lights & Generators

Cinematic single-page event lighting and power website. React 19, TanStack Start, TypeScript, Tailwind v4, GSAP ScrollTrigger and Motion. Enquiry handling runs through a same-origin TanStack Start server function.

## Development

Install Bun, then run `bun install` and `bun run dev`. Tests: `bun run test`. Production build: `bun run build`. Lovable maintains the development server and checks builds automatically in the editor.

## Business configuration

Edit `src/config/business.ts` to configure verified phone, WhatsApp, email, address, service locations, the header and footer logo, services, equipment and gallery. Contact links remain hidden until configured. Upload business media with the Lovable Assets CLI and import its `.asset.json` pointer URL.

Generated images are original demonstration visuals, not completed client projects. Equipment photos are illustrative, not an inventory catalogue. Testimonials are intentionally omitted until genuine reviews are supplied. Proposed services and FAQ answers need owner confirmation.

## Enquiries

Requests are stored in `quote_requests`. Open Lovable **More → Database → quote_requests** to see them. Browser and server validate names, Indian mobile numbers, emails, required fields and future dates. The database handler atomically caps requests to three per mobile per hour; the server enforces a honeypot. RLS blocks visitor reads, updates and deletes. The handler returns only the submission ID.

No owner email is currently sent. Enable a verified sender domain on a paid plan, provide the owner's notification email, then request notification wiring. Domain verification alone does not enable notifications. Do not put private credentials in browser configuration or the repository.

## Animation and accessibility

The homepage opens with a reversible scroll sequence that lights up the venue photo from left to right and sweeps across it before the brand reveal. Reduced motion displays the still photo and the finale links together. Gallery supports filtering, a focus-managed lightbox, arrow keys, mobile swipes and native full-screen viewing where supported.

The lighting show's photographic backdrop was found on the [Eventinterface Pinterest board](https://www.pinterest.com/eventinterface/lights-shows-and-projection-mapping/). The website uses a restored and sharpened version of the [same stage photo published by RME](https://rme-audio.de/de_artist-story/eurovision-song-contest.html) as a venue reference.

## Deployment

Recommended: publish through Lovable; database and server functions remain connected. The build targets Lovable's edge runtime and is **not** a standalone static Vite site. A plain Vercel static upload or Hostinger shared-hosting upload cannot run the enquiry server. External deployments require a compatible TanStack Start server adapter, provisioned server-side credentials and verification of the enquiry flow. Do not deploy only generated client assets if quotation submission is required.

After confirming the production domain, add its canonical URL, sitemap, structured data using verified business details, and any supplied GA4 or Search Console identifiers. Do not use the preview URL as a production canonical.
