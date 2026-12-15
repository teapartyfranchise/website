import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/index.css', import.meta.url), 'utf8');
const token = (name) => {
  const match = css.match(new RegExp('--' + name + ':\\s*(#[0-9a-fA-F]{6})'));
  assert.ok(match, 'Missing colour token: ' + name);
  return match[1];
};
function luminance(hex) {
  const rgb = hex.slice(1).match(/../g).map(channel => parseInt(channel, 16) / 255);
  const linear = rgb.map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
}
const pairs = [
  ['brand-light', 'brand-dark'],
  ['brand-light', 'brand-secondary'],
  ['brand-light', 'tp-action-green'],
  ['tp-gold-text', 'brand-light'],
  ['tp-gold-light', 'brand-dark'],
  ['tp-gold-light', 'brand-secondary'],
  ['tp-muted', 'brand-light'],
];
for (const [first, second] of pairs) {
  test(first + ' / ' + second + ' WCAG AA normal text contrast', () => {
    const values = [luminance(token(first)), luminance(token(second))].sort((a,b) => b-a);
    const ratio = (values[0] + 0.05) / (values[1] + 0.05);
    assert.ok(ratio >= 4.5, 'Contrast ratio ' + ratio.toFixed(2));
  });
}
