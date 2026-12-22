# Blackline Detailing — Auto Detailing & Ceramic Coating Website Template

Reusable static website template for automotive detailing and ceramic coating shops.
Demo brand: **Blackline Detailing**, Springfield, Missouri.

- Live preview: https://detailing-template.pages.dev/
- Hosting: Cloudflare Pages project `detailing-template` (direct upload). GitHub commits do not publish automatically.

## Reuse for a new client (minutes)

1. Edit **`site-config.js`** — business name, logo text, tagline, phone, email, address, hours, service areas, services, packages, process, reviews, FAQs, quote-form settings and SEO.
2. Replace images in `images/` (keep the same file names, or update the paths in `site-config.js`):
   - `hero-studio-corvette.webp` (+ `hero-studio-corvette-960.webp` for mobile)
   - `ceramic-coating-application.webp`
   - `paint-correction-polishing.webp`
   - `interior-detailing-cockpit.webp`
3. Regenerate the pages:
   ```bash
   node build.mjs
   ```
4. Optional rebrand color: change `--accent`, `--accent-2` and `--accent-hover` at the top of `css/styles.css`.
5. Deploy the folder contents to the client's own Cloudflare Pages project.

## Pages

- `/` Home — hero, stats, services, ceramic feature, packages, 3-step process, studio gallery, why us, reviews, service areas, FAQ, CTA
- `/services/` plus `/services/ceramic-coating/`, `/services/full-detailing/`, `/services/paint-correction/`, `/services/maintenance-specialty/`
- `/packages/`
- `/about/`
- `/reviews/`
- `/contact/` — Get a Free Quote form, studio info, hours, map
- `/service-areas/` plus one page per city (Springfield, Ozark, Nixa, Republic, Battlefield, Willard, Strafford, Rogersville, Branson)
- `/privacy/`, `404.html`, `sitemap.xml`, `robots.txt`

Every page includes SEO titles/descriptions, canonical URLs, Open Graph tags and JSON-LD `AutoRepair` / `LocalBusiness` schema (FAQ schema on the home page).

## Quote form → GoHighLevel

In `site-config.js` → `quoteForm`:
- `webhookUrl`: paste a GoHighLevel inbound webhook URL to send submissions to a workflow.
- `ghlEmbedUrl`: paste a GoHighLevel form/survey embed URL to replace the built-in form entirely.
- Leave both blank for the built-in demo confirmation message.

## Notes before a client launch

- Reviews, About story and the address/phone are demo placeholders.
- Update `url` in `site-config.js` to the client's domain and rebuild so canonical URLs and the sitemap are correct.
