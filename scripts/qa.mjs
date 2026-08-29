import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';

const url = process.env.QA_URL ?? 'http://127.0.0.1:4192/launch-line-digital/';
const outputDir = path.resolve('qa-artifacts');
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'ipad-landscape', width: 1133, height: 744 },
  { name: 'ipad-portrait', width: 744, height: 1133 },
  { name: 'mobile', width: 390, height: 844 }
];

await fs.mkdir(outputDir, { recursive: true });
const browser = await chromium.launch({ headless: true, channel: 'msedge' });
const failures = [];

for (const viewport of viewports) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  const consoleErrors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await page.goto(url, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(outputDir, `${viewport.name}.png`), fullPage: false });

  const checks = await page.evaluate(() => {
    const visibleControls = [...document.querySelectorAll('button, a, summary, input, select, textarea')]
      .map((element) => ({
        tag: element.tagName.toLowerCase(),
        text: (element.textContent ?? element.getAttribute('aria-label') ?? '').trim().slice(0, 70),
        rect: element.getBoundingClientRect(),
        style: window.getComputedStyle(element)
      }))
      .filter(({ rect, style }) => rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden');

    return {
      title: document.title,
      h1: document.querySelector('h1')?.textContent?.trim(),
      horizontalOverflow: document.documentElement.scrollWidth - window.innerWidth,
      smallControls: visibleControls
        .filter(({ rect }) => rect.height < 43.5)
        .map(({ tag, text, rect }) => `${tag} "${text}" ${Math.round(rect.height)}px`),
      heroVisible: Boolean(document.querySelector('.hero-media')?.getBoundingClientRect().height),
      sections: document.querySelectorAll('main > section').length
    };
  });

  if (checks.title !== 'Launch Line Digital | Websites and Business Automation') failures.push(`${viewport.name}: unexpected title`);
  if (checks.h1 !== 'Launch Line Digital') failures.push(`${viewport.name}: missing brand H1`);
  if (checks.horizontalOverflow > 1) failures.push(`${viewport.name}: ${checks.horizontalOverflow}px horizontal overflow`);
  if (checks.smallControls.length) failures.push(`${viewport.name}: tap targets under 44px: ${checks.smallControls.join(', ')}`);
  if (!checks.heroVisible || checks.sections < 8) failures.push(`${viewport.name}: incomplete page content`);

  if (viewport.width <= 900) {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    const navVisible = await page.getByRole('navigation', { name: 'Primary navigation' }).isVisible();
    if (!navVisible) failures.push(`${viewport.name}: mobile navigation did not open`);
  }

  await page.locator('.offer-catalog summary').click();
  if (!(await page.locator('.offer-catalog tbody tr').count() === 10)) failures.push(`${viewport.name}: offer catalog is incomplete`);

  if (viewport.name === 'desktop') {
    await page.getByRole('button', { name: 'Good calls are being missed' }).click();
    if (!(await page.locator('.fit-result h3').textContent())?.includes('Missed-Call Text-Back')) failures.push('desktop: fit check did not update its recommendation');
    await page.getByRole('button', { name: 'Use this recommendation' }).click();
    await page.waitForFunction(() => document.querySelector('select[name="interest"]')?.value === 'Missed-Call Text-Back Setup');
    if ((await page.getByLabel('What should we improve first?').inputValue()) !== 'Missed-Call Text-Back Setup') failures.push('desktop: recommendation did not reach the inquiry form');

    await page.getByLabel('Name', { exact: true }).fill('QA Test');
    await page.getByLabel('Business', { exact: true }).fill('QA Business');
    await page.getByLabel('Phone or email', { exact: true }).fill('qa@example.com');
    await page.getByLabel('What is happening now?', { exact: true }).fill('Testing the project inquiry handoff.');
    await page.getByRole('button', { name: 'Send project brief' }).click();
    const formStatus = await page.locator('.form-note').textContent();
    if (!formStatus?.includes('Opening your email app')) failures.push('desktop: project inquiry did not prepare the email handoff');
  }

  if (consoleErrors.length) failures.push(`${viewport.name}: console errors: ${consoleErrors.join(' | ')}`);
  await page.close();
}

await browser.close();

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log(`Browser QA passed at ${viewports.map(({ name }) => name).join(', ')}. Screenshots: ${outputDir}`);
