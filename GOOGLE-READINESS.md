# HABARI — Google Search and AdSense readiness

This document describes improvements made for search engine visibility and editorial review. **No implementation can guarantee Google indexing, rankings or AdSense approval.**

## What this branch improves

- The navigation distinguishes HABARI's browser utilities from third-party AI service guides.
- Search crawlers receive route-specific titles, descriptions and canonical URLs in the HTML response for known routes, without relying only on JavaScript.
- Unknown paths receive a `noindex, follow` hint rather than being described as the homepage.
- Route metadata is generated from the site's own tool and AI-service listings so it stays aligned with existing content.
- AdSense remains disabled in application code until the actual account, domain review and compliant consent flow are confirmed.

## Before submitting to AdSense

1. Review every public page for unique, accurate explanations, functioning tools and meaningful original value.
2. Test the contact form end-to-end in production; configure `VITE_WEB3FORMS_ACCESS_KEY` if that service is used. Do not publish private server credentials in the client bundle.
3. Confirm About, Contact, Privacy and Terms content is accurate, including real business/operator contact information and how third parties handle data.
4. Verify the `ads.txt` publisher ID is yours, and check the associated AdSense site/account status directly.
5. Set up an appropriate certified consent management platform where required. Leave `ADSENSE_ENABLED` false until compliance is established.
6. Inspect `/robots.txt`, `/sitemap.xml`, response codes, canonical URLs, mobile layout and Core Web Vitals after deployment.
7. Verify `https://habari.uk` in Google Search Console and submit the sitemap. Request indexing only after content and technical checks.
8. Check that each AI guide clearly identifies outside providers, official links, access limitations and independent editorial stance.
9. Review the Free Movies section and any linked services for legality, working links, misleading claims and overall site relevance.
10. Test whether your hosting/CDN deployment uses the Worker: the server-rendered metadata improvement depends on `src/worker.ts` being deployed.

## Build checks

Run `npm ci`, `npm run typecheck`, `npm run lint`, and `npm run build` before deployment.

## Limitations

The app uses client-side React rendering, so route-specific HTML metadata is **not full server-side rendering**. Google's rendering systems can execute JavaScript, but other crawlers and previews may have limited support. The Worker metadata is a first step, not a replacement for server-rendered page content or pre-rendering when necessary.
