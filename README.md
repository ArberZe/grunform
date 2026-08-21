# Grünform Garten- und Landschaftsbau

Static Astro website for Grünform in Aichtal, targeting the Filder region and Stuttgart.

## Local development

```powershell
npm install
npm run dev
```

Production validation:

```powershell
npm run check
npm run build
```

Browser tests are defined for desktop Chromium and Pixel 7 viewports:

```powershell
npx playwright install chromium
npm run test:e2e
```

## Content

- Business settings and contact data: `src/data/site.ts`
- Service content: `src/data/services.ts`
- Project case studies: `src/data/projects.ts`
- Global design system: `src/styles/global.css`

The three current project entries are intentional content patterns, not published customer claims. Replace their text and generated artwork with authentic project information and properly licensed photographs before launch. Set `isPlaceholder` to `false` after replacing each entry.

## Safe preview and launch

The project defaults to preview mode. Preview builds emit `noindex, nofollow`, and `robots.txt` disallows crawling.

Before launch:

1. Add the legal provider name, full service address, and applicable business details under `site.legal` in `src/data/site.ts`.
2. Set `site.legal.ready` to `true` only after the Impressum and privacy text have been reviewed.
3. Replace the project illustrations and default social image with authentic Grünform photography.
4. Confirm `gruenform-gartenbau.de` at the registrar and configure it in Cloudflare Pages.
5. Set `PUBLIC_SITE_STATUS=live` in the production deployment environment.
6. Run the production build and confirm that `robots.txt` allows crawling and page metadata contains `index, follow`.
7. Submit `https://gruenform-gartenbau.de/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools.

The live flag alone cannot make an incomplete site indexable: both `PUBLIC_SITE_STATUS=live` and `site.legal.ready=true` are required.

## Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Node version: `22.19` or newer
- Production environment variable after launch readiness: `PUBLIC_SITE_STATUS=live`

Security and caching headers are defined in `public/_headers`.
