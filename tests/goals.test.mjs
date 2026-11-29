// Teste Gospodar: obiective de economisire. Rulare: node tests/goals.test.mjs [filtru]
import {createRequire} from 'module';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';

const require = createRequire('/opt/node-tools/package.json');
const {chromium} = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const URL_APP = 'file://' + path.join(HERE, '..', 'index.html');
const NOW = '2026-10-14T10:00:00+03:00';
const only = process.argv[2];
const results = [];
async function T(name, fn) {
  if (only && !name.includes(only)) return;
  try { await fn(); results.push([name, true]); console.log('ok   ' + name); }
  catch (e) { results.push([name, false]); console.log('FAIL ' + name + '\n       ' + String(e.stack || e).split('\n').slice(0, 7).join('\n       ')); }
}
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium'});
async function newPage() {
  const ctx = await browser.newContext({viewport: {width: 1280, height: 900}, locale: 'ro-RO', timezoneId: 'Europe/Bucharest'});
  await ctx.route(/^https?:/, r => r.abort());
  const page = await ctx.newPage(); page.errs = []; page.net = [];
  page.on('pageerror', e => page.errs.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') page.errs.push(m.type() + ': ' + m.text()); });
  page.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) page.net.push(r.url()); });
  await page.addInitScript(() => { window.__csp = []; document.addEventListener('securitypolicyviolation', e => window.__csp.push(e.violatedDirective)); });
  await page.clock.install({time: new Date(NOW)});
  page.ctx = ctx; await page.goto(URL_APP); await page.waitForSelector('#view h2'); return page;
}
const E = (p, fn, a) => p.evaluate(fn, a);
const clean = async p => { assert.deepEqual(await p.evaluate(() => window.__csp), []); assert.deepEqual(p.errs, []); assert.deepEqual(p.net, []); };
const nav = async (p, v) => { await p.click(`#nav [data-v="${v}"]`); await p.waitForTimeout(80); };

await T('motor: luni rămase, rata lunară rotunjită în sus, atins, termen depășit', async () => {
  const p = await newPage();
  const r = await E(p, () => { const U = GOSPODAR.U;
    return { m1: U.goalMonthsLeft('2027-01-14', '2026-10-14'), m2: U.goalMonthsLeft('2027-01-13', '2026-10-14'), m3: U.goalMonthsLeft('2026-10-20', '2026-10-14'), m4: U.goalMonthsLeft('2026-10-14', '2026-10-14'), m5: U.goalMonthsLeft('', '2026-10-14') }; });
  assert.deepEqual(r, {m1: 3, m2: 2, m3: 1, m4: 0, m5: 0});
  const s = await E(p, () => { GOSPODAR.S.wipeAll(); const S = GOSPODAR.S, U = GOSPODAR.U;
    return [U.goalStats({target: 100000, saved: 10000, deadline: '2027-01-14'}, '2026-10-14'), U.goalStats({target: 100000, saved: 100000, deadline: '2027-01-14'}, '2026-10-14'), U.goalStats({target: 100000, saved: 5, deadline: '2026-09-01'}, '2026-10-14'), U.goalStats({target: 100000, saved: 5}, '2026-10-14')]; });
  assert.equal(s[0].rem, 90000); assert.equal(s[0].monthly, 30000); assert.equal(s[0].pct, 0.1);
  assert.equal(s[1].done, true); assert.equal(s[1].monthly, null);
  assert.equal(s[2].overdue, true); assert.equal(s[2].monthly, null);
  assert.equal(s[3].monthly, null); assert.equal(s[3].overdue, false);
  const c = await E(p, () => GOSPODAR.U.goalStats({target: 100000, saved: 0, deadline: '2027-01-14'}, '2026-10-14').monthly); assert.equal(c, 33334);
  await p.ctx.close();
});

await T('interfață: adăugare, contribuție manuală, cont legat, editare, ștergere, persistență', async () => {
  const p = await newPage();
  await E(p, () => { GOSPODAR.S.wipeAll(); GOSPODAR.S.addAccount({name: 'Economii', cur: 'RON', open: 25000}); GOSPODAR.S.commit('all'); GOSPODAR.U.go('dash', false); });
  await nav(p, 'goals');
  assert.equal(await p.locator('#view h2').innerText(), await E(p, () => GOSPODAR.G.t('nav_goals')));
  await p.click('[data-act=addgoal]');
  await p.fill('#gl-name', 'Fond de urgență'); await p.fill('#gl-target', '1000'); await p.fill('#gl-deadline', '2027-01-14');
  await p.locator('dialog[open] [data-dk=ok]').last().click(); await p.waitForTimeout(150);
  let txt = await p.locator('#view').innerText();
  assert.match(txt, /Fond de urgență/); assert.match(txt, /Fond de urgență/);
  await p.click('[data-act=goalcontrib]'); await p.fill('#gc-amt', '150');
  await p.locator('dialog[open] [data-dk=ok]').last().click(); await p.waitForTimeout(150);
  assert.equal(await E(p, () => GOSPODAR.S.data().goals[0].saved), 15000);
  assert.equal(await p.locator('[role=progressbar]').first().getAttribute('aria-valuenow'), '15');
  // legat de cont: progresul = soldul contului (250 RON)
  await p.click('[data-act=editgoal]'); await p.selectOption('#gl-acc', {label: 'Economii (RON)'});
  await p.locator('dialog[open] [data-dk=ok]').last().click(); await p.waitForTimeout(150);
  assert.equal(await p.locator('[role=progressbar]').first().getAttribute('aria-valuenow'), '25');
  assert.equal(await p.locator('[data-act=goalcontrib]').count(), 0);
  // suma invalidă e respinsă
  await p.click('[data-act=editgoal]'); await p.fill('#gl-target', 'abc');
  await p.locator('dialog[open] [data-dk=ok]').last().click(); await p.waitForTimeout(100);
  assert.equal(await E(p, () => GOSPODAR.S.data().goals[0].target), 100000);
  await p.keyboard.press('Escape');
  // persistență după reîncărcare (ceasul fals rămâne)
  await p.waitForTimeout(600); await p.reload(); await p.waitForSelector('#view h2');
  assert.equal(await E(p, () => GOSPODAR.S.data().goals.length), 1);
  await nav(p, 'goals'); await p.click('[data-act=editgoal]'); await p.locator('dialog[open] [data-dk=del]').last().click();
  await p.locator('dialog[open] [data-dk=ok]').last().click().catch(() => {}); await p.waitForTimeout(200);
  assert.equal(await E(p, () => GOSPODAR.S.data().goals.length), 0);
  await clean(p); await p.ctx.close();
});

await T('i18n: toate cheile noi în 8 limbi, fără chei brute; migrare fără goals', async () => {
  const p = await newPage();
  for (const l of ['ro', 'en', 'fr', 'it', 'es', 'pt', 'hu', 'de']) {
    const r = await E(p, l => { GOSPODAR.G.setLang(l); GOSPODAR.S.wipeAll(); GOSPODAR.S.data().goals.push({id: 'g1', name: 'X', target: 5000, saved: 100, acc: '', deadline: '2027-02-01', note: ''}); GOSPODAR.U.go('goals', false); return document.querySelector('#view').innerText + '|' + document.querySelector('#nav').innerText; }, l);
    assert.ok(!/\b(goal_|goals_|nav_goals|add_goal|no_goals)/.test(r), l + ': ' + r.slice(0, 120));
  }
  const m = await E(p, () => GOSPODAR.S.migrate({v: 1, accounts: [], txs: []}).goals);
  assert.deepEqual(m, []);
  await p.ctx.close();
});

await browser.close();
const bad = results.filter(r => !r[1]).length;
console.log(`\n${results.length - bad}/${results.length} teste verzi`); process.exit(bad ? 1 : 0);
