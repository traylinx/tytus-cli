// get.traylinx.com is no product page any more (2 January 2027). It sold an old product and had typed prices that went
// stale twice. Whoever opens it goes to traylinx.com; only the install scripts beside it stay for people who use them.
//
// Run: node tests/landing-pricing.test.mjs     (outside web/ on purpose: everything in there is published)
import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync(new URL('../web/index.html', import.meta.url), 'utf8');
assert.match(html, /<meta http-equiv="refresh" content="0; url=https:\/\/traylinx\.com\/">/, 'leads to the start page');
assert.match(html, /<a href="https:\/\/traylinx\.com\/">/, 'has a link for browsers that do not follow');
assert.doesNotMatch(html, /[€$]\s?\d|\d\s?€|<script/, 'no typed price and no script');
for (const name of ['install.sh', 'install.ps1', 'catalog.json']) {
  assert.ok(fs.readFileSync(new URL(`../web/${name}`, import.meta.url), 'utf8').length > 100, `${name} stays`);
}
console.log('ok: the page leads to traylinx.com, the install scripts stay');
