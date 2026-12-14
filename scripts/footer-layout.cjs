'use strict';
const assert = require('node:assert/strict');

// The whole action group is centered. Its last member is the original Quarto control.
async function checkFooter(page, label) {
  const m = await page.evaluate(() => {
    const footer = document.querySelector('footer.footer .pw-publication-footer');
    const links = footer.querySelector(':scope > .pw-publication-footer-links');
    const note = footer.querySelector(':scope > p');
    const box = el => {
      const { left, right, top, bottom, height, width } = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return { left, right, top, bottom, height, width, font: s.fontSize, position: s.position,
        visible: s.visibility === 'visible' && Number(s.opacity) > 0,
        borderless: ['Top', 'Right', 'Bottom', 'Left'].every(side => s['border' + side + 'Width'] === '0px'),
        background: s.backgroundColor, text: el.textContent.trim() };
    };
    return {
      viewport: innerWidth, width: document.documentElement.scrollWidth,
      single: document.querySelectorAll('#quarto-back-to-top').length === 1 &&
        document.querySelectorAll('.pw-feedback-slot').length === 1,
      structure: footer.children.length === 2 && note === footer.firstElementChild &&
        links.matches('.pw-publication-footer-links:has(> .pw-publication-attribution:first-child + button.pw-feedback-slot + #quarto-back-to-top:last-child)'),
      credit: links.querySelector('.pw-carambi-link').href,
      keyboard: links.lastElementChild.tabIndex, label: links.lastElementChild.getAttribute('aria-label'),
      note: box(note), row: box(links), items: Array.from(links.children, box),
      gap: parseFloat(getComputedStyle(links).columnGap), wrap: getComputedStyle(links).flexWrap,
    };
  });
  const [credit, feedback, top] = m.items;
  const en = await page.locator('html').getAttribute('lang') === 'en';
  assert(m.single && m.structure, label + ' — one note and three ordered actions');
  assert.equal(m.credit, en ? 'https://carambi.com/' : 'https://carambi.com/zh/', label);
  assert.match(m.note.text, /Password b0\.85/, label);
  assert.equal(feedback.text, en ? 'Private feedback' : '私下反馈', label);
  assert.equal(top.text, en ? 'Back to top' : '回到顶部', label);
  assert.equal(m.label, top.text, label);
  assert.equal(m.keyboard, 0, label);
  assert.equal(top.position, 'static', label);
  assert(m.width <= m.viewport && m.note.bottom <= m.row.top, label + ' — no overflow or overlap');
  assert.equal(m.wrap, 'wrap', label);
  for (const item of m.items) {
    assert(item.visible && item.height >= 44 && item.left >= 0 && item.right <= m.viewport + 1, label + ' — usable targets');
    assert.equal(item.font, m.note.font, label);
  }
  for (const item of [feedback, top]) {
    assert(item.borderless && item.background === 'rgba(0, 0, 0, 0)', label + ' — borderless text controls');
  }
  const fits = credit.width + feedback.width + top.width + 2 * m.gap <= m.row.width + .1;
  const lines = [];
  for (const item of m.items) {
    if (!lines.length || item.top >= lines.at(-1).at(-1).bottom) lines.push([]);
    const line = lines.at(-1);
    if (line.length) assert(item.left > line.at(-1).right && Math.abs(item.top - line[0].top) < 1, label + ' — separate, aligned actions');
    line.push(item);
  }
  assert.equal(lines.length === 1, fits, label + ' — wrap only when space runs out');
  for (const line of lines) {
    assert(Math.abs(line[0].left + line.at(-1).right - m.row.left - m.row.right) <= 2, label + ' — centered line');
  }
  return m;
}

module.exports = { checkFooter };
