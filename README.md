# Des Moines Window Cleaners — Website

Local-SEO-optimized Astro site for Des Moines Window Cleaners (family-owned window & exterior cleaning, Des Moines metro).

Built with the Local Website Designer + Local SEO Strategist skills. Static Astro, ready for Cloudflare Pages.

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server at `localhost:4321` |
| `npm run build` | Build to `./dist/` |
| `npm run preview` | Preview the production build locally |

## Pages (24 total)

- `/` Homepage
- 5 service pages: residential-window-cleaning, commercial-window-cleaning, pressure-washing, gutter-cleaning, screen-cleaning
- `/services/` services index (also lists interior, exterior, storefront)
- 8 location pages: des-moines, west-des-moines, ankeny, urbandale, clive, waukee, johnston, altoona
- `/service-area/`, `/about/`, `/contact/`, `/reviews/`
- `/privacy/`, `/terms/`, `/disclaimer/`, `/thanks/`, `/404`

## Where to edit content

All business data lives in `src/data/`:
- `site.ts` — phone, email, hours, colors, **Web3Forms key** (placeholder, must replace)
- `services.ts` — the 5 services (copy, pricing, FAQs)
- `cities.ts` — the 8 location pages (unique local content)
- `schema.ts` — JSON-LD builders (LocalBusiness, Service, BreadcrumbList, FAQPage)

## BEFORE LAUNCH — owner to-do

1. **Replace the Web3Forms key.** In `src/data/site.ts`, set `web3formsKey` to a real free key from https://web3forms.com (sign up with `contact@desmoineswindowcleaners.com`). Until then the quote form will not deliver. Test one real submission after.
2. **Confirm hours** in `src/data/site.ts` (`hoursDisplay`) — currently assumed Mon-Fri 8-5, Sat by appointment.
3. **Confirm "5 years / since 2020"** and **"licensed and insured"** claims are accurate (they appear sitewide).

> Reviews: there is no reviews section anywhere on the site (removed per owner request). Once you have real Google reviews, add a testimonials section back and pair it with Review/AggregateRating schema.

## Deploy (Cloudflare Pages)

1. Push to a GitHub repo.
2. Cloudflare dashboard → Workers & Pages → Create → Connect to Git → pick the repo.
3. Framework preset: **Astro** · Build command: `npm run build` · Output dir: `dist`.
4. **Set environment variable `NODE_VERSION = 22` BEFORE the first deploy** (Settings → Environment variables → Production). This is the #1 first-build failure.
5. Save and Deploy. Add the custom domain `desmoineswindowcleaners.com` under Custom domains.

## Post-launch

Google Search Console + Bing Webmaster (submit `/sitemap-index.xml`), Google Business Profile (claim + verify, primary category "Window cleaning service"), GA4, then citations (Yelp, BBB, Apple Business Connect) with identical NAP.
