# Grünform Garten- und Landschaftsbau

Static bilingual Astro website for Grünform in Aichtal, targeting the Filder region and Stuttgart. German is the default language at the root URLs; complete English equivalents live under `/en/`.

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
- English service content: `src/data/services.en.ts`
- Project case studies: `src/data/projects.ts`
- English project case studies: `src/data/projects.en.ts`
- Locale labels and German/English slug mappings: `src/data/i18n.ts`
- Global design system: `src/styles/global.css`

The three project entries use authentic supplied Grünform photography and are marked with `isPlaceholder: false`. Uploaded source WebP files remain in `public/images/services`; descriptive, compressed AVIF/WebP delivery copies live in `public/images/work`. Review thumbnails live in `public/images/reviews`.

Every translated page has a canonical URL plus reciprocal `de`, `en`, and `x-default` alternate links. When adding a service or project, add both language records and extend the corresponding slug map in `src/data/i18n.ts` so the header switcher keeps visitors on the equivalent page.

## Safe preview and launch

The project defaults to preview mode. Preview builds emit `noindex, nofollow`, and `robots.txt` disallows crawling.

Before launch:

1. Add the legal provider name, full service address, and applicable business details under `site.legal` in `src/data/site.ts`.
2. Set `site.legal.ready` to `true` only after the Impressum and privacy text have been reviewed.
3. Confirm permission to publish every supplied project and review photograph, and replace the default social image with an approved branded preview.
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
