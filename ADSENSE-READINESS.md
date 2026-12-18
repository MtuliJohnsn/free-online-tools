# HABARI publishing and AdSense readiness checklist

Last reviewed: December 18, 2026. This is an owner checklist, not a declaration of policy compliance or approval.

## Before publishing changes

- Keep all 82 browser utilities (including games), 100 AI profiles, 30 learning articles, ten game guides and the Free Movies guide accessible. Check the PR's Quality checks and SEO indexing checks.
- Download the `habari-editorial-qa` artifact. Inspect the mobile/desktop guide screenshots, reference report, local mobile preview measurements, and content/indexing inventory. Automated HTTP status does not establish relevance, licensing, or whether a provider still offers a feature. Review redirects and failed/inconclusive GETs as an editorial task.
- Original worked cases must have independently checkable inputs, outputs and limitations. Do not invent personal credentials, provider testing, benchmarks or user experiences. Counts are internal triage aids—not minimum Google AdSense requirements.
- Review the movie guide's provider pages and title-specific rights. HABARI hosts no movies and links to official gateways rather than individual uploads. The Prelinger collection is narrower than a general mixed-rights film collection; verify the rights for each item regardless. If permission is uncertain, do not encourage viewing or reuse. Keep the movie guide accessible but exclude it from future Auto ads as a conservative editorial decision.

## After the owner merges and Cloudflare publishes

- Confirm the production deployment uses the expected merge commit; open the public home, guides, a worked lesson, main utility directory, Free Movies, About, Contact, Privacy and Terms on mobile and desktop. Check live 404 handling and the canonical HTTPS domain.
- In [Google Search Console](https://search.google.com/search-console/), select the habari.uk domain property. Check Sitemaps for `https://habari.uk/sitemap.xml` and inspect the Page indexing report. Compare reported canonical and duplicate URLs with the built inventory.
- Use URL Inspection for /, /guides, /guides/qr-codes-that-scan, /guides/evaluate-ai-answers-against-source-material, /tools/languagetool, /tools/loan-calculator, /free-movies, /privacy and /terms. Compare Google's indexed version with the live test (especially updated guide text), verify the Google-selected canonical, crawl status and reasons for exclusion. A sitemap or live test does not establish indexing. Where appropriate, the owner may request indexing for substantially changed pages; do not submit it without the owner's approval.
- Review mobile Core Web Vitals and field data when available. The CI local preview measurements are not production PageSpeed or real-user results.
- Check the actual AdSense Sites status and Policy Center, including any low-value or copyright issue. Verify publisher ownership via the approved verification method; do not turn on the ad loader merely to display ads during review. The repository retains verification metadata and ads.txt with ad serving disabled.

## Consent and advertising gates

Google advertising remains disabled in the repository. Before enabling it separately, the owner must confirm eligibility, the site's approval status, a Google-certified TCF CMP as required for EEA, UK and Switzerland, applicable US-state privacy choices, a functioning consent/withdrawal flow, and a clear privacy notice. Active messages in a dashboard are not proof that the right choices are presented on production. Test actual behavior by region. Avoid placements near game controls, calculators, navigation, or download buttons. Configure specific Auto ads page exclusions for Free Movies and any other page not appropriate for ads; noindex is not an ad-placement exclusion. No account changes or review submissions are authorized by this checklist.

## Google documentation consulted

- [AdSense site readiness](https://support.google.com/adsense/answer/7299563)
- [Content quality and insufficient content](https://support.google.com/adsense/answer/81904)
- [Google Publisher Policies and restrictions](https://support.google.com/adsense/answer/10008391)
- [Ad placement policies](https://support.google.com/adsense/answer/1346295)
- [Certified CMP requirements](https://support.google.com/adsense/answer/13554116)
- [Auto ads page exclusions](https://support.google.com/adsense/answer/9262311)
- [Search Console URL Inspection](https://support.google.com/webmasters/answer/12482179)

Request a new AdSense review only after owner confirmation of the live checks, remaining source review and real Search Console findings. Google does not guarantee approval, a fixed word total, or a set recrawl time. Do not use temporary SEO tricks to hide a policy risk from reviewers; improve the content for actual readers.
