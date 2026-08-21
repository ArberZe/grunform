import { expect, test } from '@playwright/test';

const routes = [
  '/',
  '/leistungen/',
  '/leistungen/gartenbau-gartengestaltung/',
  '/leistungen/pflaster-wegearbeiten/',
  '/leistungen/terrassenbau/',
  '/leistungen/zaunbau-sichtschutz/',
  '/leistungen/rasen-rollrasen/',
  '/leistungen/bagger-erdarbeiten/',
  '/leistungen/gartenpflege-hecken-baumpflege/',
  '/projekte/',
  '/ueber-uns/',
  '/einsatzgebiet/',
  '/kontakt/',
];

test('all primary pages are reachable and have essential SEO markup', async ({ page }) => {
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator('h1'), `${route} must have one H1`).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S{40,}/);
  }
});

test('contact actions use the confirmed business details', async ({ page }) => {
  await page.goto('/kontakt/');
  const whatsAppLinks = page.locator('a[href^="https://wa.me/4915560991003"]');
  await expect(whatsAppLinks.first()).toBeVisible();
  expect(await whatsAppLinks.count()).toBeGreaterThanOrEqual(2);
  await expect(page.locator('a[href="tel:+4915560991003"]').first()).toBeVisible();
  await expect(page.locator('a[href="mailto:kontakt.gartenservice@gmail.com"]').first()).toBeVisible();
});

test('navigation works without horizontal overflow', async ({ page }, testInfo) => {
  await page.goto('/');
  if (testInfo.project.name.startsWith('mobile')) {
    const toggle = page.getByRole('button', { name: 'Menü öffnen' });
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(page.getByRole('navigation', { name: 'Hauptnavigation' })).toBeVisible();
    await page.getByRole('link', { name: 'Leistungen', exact: true }).click();
    await expect(page).toHaveURL(/\/leistungen\/$/);
  } else {
    await page.getByRole('link', { name: 'Projekte', exact: true }).click();
    await expect(page).toHaveURL(/\/projekte\/$/);
  }

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test('preview mode remains protected from indexing', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  const robots = await page.request.get('/robots.txt');
  expect(await robots.text()).toContain('Disallow: /');
});
