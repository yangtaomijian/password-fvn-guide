'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, webkit } = require('playwright');
const { checkFooter } = require('./footer-layout.cjs');
const base = process.env.GUIDE_BASE_URL;
const output = process.env.PW_FOOTER_REPORT;
assert(base, 'Set GUIDE_BASE_URL to the bilingual preview');
// A previous theme may still be used to compare content geometry and link destinations.
const baseline = process.env.PW_FOOTER_BASELINE_CSS && fs.readFileSync(process.env.PW_FOOTER_BASELINE_CSS, 'utf8');
const report = [];
async function openFooter(page, locale, route) {
  await page.goto(`${base}/${locale}${route}`);
  await page.locator('body.pw-custom-layout-ready').waitFor();
  await page.evaluate(() => document.fonts.ready);
  // Existing article discussion GET settles asynchronously after page load.
  // Measure the footer after its final read state, without any backend writes.
  if (route) await page.locator('.pw-discussion-comments[aria-busy="false"]').waitFor();
  // Let the original return control dock beside the feedback trigger.
  await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  try { await page.waitForFunction(() => document.querySelector('footer .pw-publication-footer-links > #quarto-back-to-top')); } catch (error) { console.error('Footer setup state', await page.evaluate(() => ({ url:location.href, scrollY, innerHeight, scrollHeight:document.documentElement.scrollHeight, footer:document.querySelector('footer')?.getBoundingClientRect().toJSON(), bodyClass:document.body.className }))); throw error; }
  // On narrow screens the last action can wrap to another line.
  await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  // WebKit can expose the docked row's new scrollHeight before committing
  // its scroll range. Re-establish the requested bottom as that state updates.
  await page.waitForFunction(() => {
    scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
    return scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
  });
}
async function metrics(page) {
  return page.evaluate(() => {
    const footer = document.querySelector('footer.footer').getBoundingClientRect();
    const selectors = ['footer.footer', '.nav-footer', '.nav-footer-left', '.pw-publication-footer', '.pw-publication-footer-links'];
    return {
      viewport: innerWidth,
      main: (() => { const r = document.querySelector('main.content').getBoundingClientRect(); return [r.x, r.width, r.height]; })(),
      nodes: selectors.map(selector => {
        const element = document.querySelector(selector), r = element.getBoundingClientRect(), s = getComputedStyle(element);
        return { selector, box: [r.x, r.y - footer.y, r.width, r.height], center: r.x + r.width / 2,
          styles: Object.fromEntries(['paddingLeft', 'paddingRight', 'fontSize', 'lineHeight', 'color', 'textAlign', 'display'].map(k => [k, s[k]])),
          text: element.textContent, links: [...element.querySelectorAll('a')].map(a => [a.textContent, a.getAttribute('href')]) };
      })
    };
  });
}
async function run(name, type, options) {
  const browser = await type.launch({ headless: true, ...options });
  let centered = 0, responsive = 0, search = 0;
  try {
    for (const locale of ['', 'en/']) for (const colorScheme of ['light', 'dark']) {
      const cases = [320, 390, 430, 768, 992, 1099, 1100, 1440, 1920].map(width => ({ width, route: '' }));
      for (const width of [320, 390, 991, 992, 1440]) cases.push({ width, route: 'guide/path-system.html' });
      for (const { width, route } of cases) {
        const label = `${name}/${locale || 'zh'}/${colorScheme}/${route || 'home'}/${width}`;
        console.log(`${label}: checking`);
        const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme });
        const before = baseline ? await browser.newPage({ viewport: { width, height: 900 }, colorScheme }) : null;
        if (before) await before.route('**/assets/pw-color-schemes.css', r => r.fulfill({ body: baseline, contentType: 'text/css' }));
        await openFooter(page, locale, route);
        if (before) await openFooter(before, locale, route);
        const actual = await metrics(page), old = before ? await metrics(before) : null;
        actual.layout = await checkFooter(page, label);
        if (old) {
          assert.deepEqual(actual.main, old.main, label + ' — content geometry');
          assert.equal(actual.nodes[0].text, old.nodes[0].text, label);
          assert.deepEqual(actual.nodes[0].links, old.nodes[0].links, label);
        }
        if (!route && width >= 1100) {
          for (const selector of ['.nav-footer', '.pw-publication-footer', '.pw-publication-footer-links']) {
            const a = actual.nodes.find(n => n.selector === selector);
            assert(Math.abs(a.center - width / 2) <= 1, `${label}: ${selector} centers on the page`);
          }
          centered++;
        } else {
          for (const node of actual.nodes) assert(node.box[0] >= -1 && node.box[0] + node.box[2] <= width + 1, `${label}: footer stays within the page`);
          responsive++;
        }
        if (output && !route && colorScheme === 'dark' && [390, 1440, 1920].includes(width)) {
          await page.screenshot({ path: path.join(output, `footer-after-${name}-${locale ? 'en' : 'zh'}-${width}.png`) });
        }
        if (!route && width === 390) {
          await page.goto(`${base}/${locale}`);
          await page.locator('body.pw-custom-layout-ready').waitFor();
          await page.locator('.pw-search-launcher').click();
          await page.locator('.aa-DetachedContainer .aa-Input').fill('zzzxnonexistent');
          await page.locator('.quarto-search-no-results').waitFor({ state: 'visible' });
          const visible = await page.locator('.quarto-search-no-results').evaluate(e => {
            const r = e.getBoundingClientRect(), parent = e.closest('.aa-SourceNoResults').getBoundingClientRect();
            return r.top >= parent.top - 1 && r.bottom <= parent.bottom + 1 && r.top >= 0 && r.bottom <= visualViewport.height;
          });
          assert(visible, `${label}: mobile homepage search hint is complete`);
          await page.locator('.aa-DetachedCancelButton').click();
          await page.locator('.aa-DetachedContainer').waitFor({ state: 'hidden' }); search++;
        }
        if (route && width < 992) {
          const docked = await page.locator('footer #quarto-back-to-top').elementHandle();
          await page.evaluate(() => scrollTo({ top: 720, behavior: 'instant' }));
          await page.waitForFunction(el => document.querySelector('main #quarto-back-to-top') === el, docked);
          await page.evaluate(() => scrollBy({ top: -150, behavior: 'instant' }));
          await page.waitForFunction(el => {
            const r = el.getBoundingClientRect();
            return r.width === 42 && r.height === 42 && r.bottom <= document.querySelector('#quarto-header').getBoundingClientRect().bottom + 1 &&
              el.contains(document.elementFromPoint(r.x + 21, r.y + 21));
          }, docked);
          await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
          await page.waitForFunction(el => document.querySelector('.pw-publication-footer-links > #quarto-back-to-top') === el, docked);
          assert.equal(await page.locator('#quarto-back-to-top').count(), 1);
          await docked.dispose();
        }
        if (!route && width === 1440) {
          // Keep the immediate Enter path. Exercise Space on a fresh docking, too.
          for (const key of ['Enter','Space']) {
            if (key === 'Space') await openFooter(page, locale, route);
            await page.locator('#quarto-back-to-top').focus(); await page.keyboard.press(key);
            await page.waitForFunction(() => scrollY === 0 && document.activeElement === document.querySelector('main.content h1'));
            await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
            assert(await page.evaluate(() => scrollY === 0 && document.activeElement === document.querySelector('main.content h1')),
              label + ': ' + key + ' holds position and focus after undocking');
          }
        }
        report.push({ engine: name, locale: locale || 'zh', colorScheme, width, route: route || 'home', actual });
        if (before) await before.close(); await page.close();
      }
      console.log(`${name}: ${locale || 'zh'} ${colorScheme} footer cases complete`);
    }
  } finally { await browser.close(); }
  console.log(`${name}: PASS ${centered} centered desktop home footers; ${responsive} responsive mobile/tablet/article footers; ${search} mobile home search states`);
}
(async () => {
  await run('Edge', chromium, { executablePath: '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge' });
  await run('WebKit', webkit, process.env.WEBKIT_EXECUTABLE ? { executablePath: process.env.WEBKIT_EXECUTABLE } : {});
  if (output) fs.writeFileSync(path.join(output, 'footer-regression.json'), JSON.stringify(report, null, 2));
})().catch(error => { console.error(error); process.exitCode = 1; });
