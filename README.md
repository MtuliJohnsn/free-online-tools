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
npm run typecheck
npm run lint
npm run build
```

GitHub Actions runs the same checks for pushes to `main` and pull requests targeting `main`.

## Advertising

The AdSense publisher script is present in the site shell. Ad units are disabled until both `ADSENSE_CLIENT_ID` and `ADSENSE_AD_SLOT` are configured in `src/lib/ads.ts`. Before serving ads, verify the site's consent setup and privacy disclosures for the regions where visitors are located.
