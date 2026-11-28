# HABARI

HABARI is a React, TypeScript and Vite website containing browser-based utilities and a directory of third-party AI services.

## Local development

1. Install Node.js 22 or later.
2. Install dependencies:

   ```bash
   npm ci
   ```

3. Copy `.env.example` to `.env.local` and set the contact form key:

   ```env
   VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
   ```

   Obtain the key from your Web3Forms account. The contact form will not send messages unless this variable is configured. Add the same variable to your deployment provider's environment settings before building the production site.

4. Start the development server:

   ```bash
   npm run dev
   ```

## Quality checks

Run these commands before deploying:

```bash
npm ci
npm run typecheck
npm run lint
npm run build
```

GitHub Actions runs the same checks for pushes to `main` and pull requests targeting `main`. The workflow uses read-only repository permissions and does not modify or push dependency lockfiles. Review dependency updates separately and commit the reviewed lockfile through a normal change.

## Advertising

AdSense Auto ads are disabled in `src/lib/ads.ts`. The publisher verification meta tag is present in `index.html`, and the publisher record is in `public/ads.txt`. The AdSense JavaScript is not loaded while `ADSENSE_ENABLED` is false.

Do not enable ads until the site has been approved in AdSense and the required consent-management configuration and privacy disclosures have been verified for the regions served. When those checks are complete, enable the guarded loader in `src/lib/ads.ts`; the loader in `src/components/AdSenseAutoAds.tsx` is the single owner of the script.
