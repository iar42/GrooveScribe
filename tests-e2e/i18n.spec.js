import { test, expect } from './fixtures.js';
import { loadGroove, getSvg, getMidi } from './helpers.js';

const GROOVE =
  '/index.html?TimeSig=4/4&Div=16&Tempo=80&Measures=1&H=|xxxxxxxxxxxxxxxx|&S=|----O-------O---|&K=|o-------o-------|';

async function chooseLanguage(page, name) {
  await page.click('#languageAnchor');
  await page.click(`#languageContextMenu >> text=${name}`);
}

test('switching language is live, remembered, and leaves the groove alone', async ({ page }) => {
  await loadGroove(page, GROOVE);
  const before = { svg: await getSvg(page), midi: await getMidi(page), url: page.url() };
  await expect(page.locator('.snare-label')).toHaveText('Snare');

  await chooseLanguage(page, 'Íslenska');
  await expect(page.locator('.snare-label')).toHaveText('Snerill');
  await expect(page.locator('#languageCode')).toHaveText('IS');
  await expect(page.locator('html')).toHaveAttribute('lang', 'is');
  await expect(page.locator('#view-edit-switch')).toHaveText('Skipta yfir í LESHAM');
  expect({ svg: await getSvg(page), midi: await getMidi(page), url: page.url() }).toEqual(before);

  // Markup generated after the switch is translated too.
  await page.click('#subdivision_8ths');
  await expect(page.locator('.snare-label')).toHaveText('Snerill');

  await page.reload();
  await page.waitForSelector('#svgTarget svg');
  await expect(page.locator('.snare-label')).toHaveText('Snerill');

  await chooseLanguage(page, 'English');
  await expect(page.locator('.snare-label')).toHaveText('Snare');
});

test('sheet-music headings follow the language', async ({ page }) => {
  await loadGroove(page, GROOVE);
  await page.evaluate(() => window.myGrooveWriter.permutationPopupClick('kick_16ths'));
  await expect(page.locator('#svgTarget')).toContainText('Singles');
  await chooseLanguage(page, 'Íslenska');
  await expect(page.locator('#svgTarget')).toContainText('Einföld slög');
  await expect(page.locator('#PermutationOptions')).toContainText('Þreföld slög');
});

for (const lang of ['en', 'is']) {
  test(`the top nav stays on one row in a narrow window (${lang})`, async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 700 });
    await loadGroove(page, GROOVE + '&lang=' + lang);
    const left = await page.locator('#upperLeft').boundingBox();
    const right = await page.locator('#upperRight').boundingBox();
    expect(right.y).toBe(left.y);
  });
}

test.describe('with an Icelandic browser', () => {
  test.use({ locale: 'is-IS' });

  test('the editor starts in Icelandic', async ({ page }) => {
    await loadGroove(page, GROOVE);
    await expect(page.locator('#groovesAnchor')).toContainText('Grúv');
  });

  test('?lang=en overrides it', async ({ page }) => {
    await loadGroove(page, GROOVE + '&lang=en');
    await expect(page.locator('#groovesAnchor')).toContainText('Grooves');
  });
});
