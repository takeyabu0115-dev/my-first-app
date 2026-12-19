#!/usr/bin/env node
/*
 * champion_gate_test.js — チャンピオン制（ほかく・チャレンジの解放／階級マスターの追加）のブラウザテスト（2026-12-19）
 * 実行: node champion_gate_test.js     終了コード: 全合格=0 / 不合格あり=1
 * しくみ: capture_yog_test.js と同じ。一時の静的サーバーで index.html（無改造）を配り、Playwright（ヘッドレス）で実際に操作する。
 *   昇級フローは、大会の途中経過 tour={n:2,pts:10} を入れたセーブ＋最強編成で最後の1レースを走らせて確かめる（2点以上＝3位以内で優勝）。
 */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const SAVE_KEY = 'dinoDash_save_v1', INDEX = path.join(__dirname, 'index.html');
function loadPW() {
  for (const t of [process.env.PLAYWRIGHT_MODULE, 'playwright', '/home/hatch/workspace/tools/pw-mcp/node_modules/playwright'].filter(Boolean)) { try { return require(t); } catch (e) {} }
  console.error('Playwright が見つかりません'); process.exit(2);
}
const own = (lv, extra) => Object.assign({ count: 1, bonus: 0, lv, exp: 0, roll: [0, 0, 0, 0] }, extra || {});
const FLAGS = { mig999: true, mig2000: true, mig5000: true, migTotsu: true, urPromoRefund: 'done', urPromoRefund2: 'done', urPromoRefund3: 'done' };
const pad2 = n => String(n).padStart(2, '0'), _d = new Date(), TODAY = _d.getFullYear() + '-' + pad2(_d.getMonth() + 1) + '-' + pad2(_d.getDate());
const STRONG = { soseiryu: own(30), revelation: own(30), kouryu: own(30) };
const WEAKISH = { giga: own(1) };
const save = (owned, extra) => Object.assign({ lastDaily: TODAY, guideDone: true, coins: 5000, owned, registered: Object.fromEntries(Object.keys(owned).map(k => [k, true])), party: Object.keys(owned).slice(0, 3), secFirst: {}, challenge: { r1: false, r2: false }, rankScheme: 2 }, FLAGS, extra || {});
let fails = 0;
const chk = (label, ok, detail) => { if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + label + (detail !== undefined ? '  [' + detail + ']' : '')); };

async function main() {
  const html = fs.readFileSync(INDEX);
  const srv = http.createServer((req, res) => {
    const u = req.url.split('?')[0];
    if (u === '/index.html') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(html); }
    else if (/^\/sprites\/[\w-]+\.png$/.test(u) && fs.existsSync(path.join(__dirname, u))) { res.writeHead(200, { 'Content-Type': 'image/png' }); res.end(fs.readFileSync(path.join(__dirname, u))); }
    else if (u === '/blank') { res.writeHead(200, { 'Content-Type': 'text/html' }); res.end('<!doctype html>'); }
    else { res.writeHead(u === '/favicon.ico' ? 204 : 404); res.end(); }
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + srv.address().port;
  const browser = await loadPW().chromium.launch({ headless: true });
  async function open(sv, size) {
    const ctx = await browser.newContext({ viewport: size || { width: 390, height: 844 } });
    const page = await ctx.newPage(); const errors = [];
    page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
    await page.goto(base + '/blank');
    await page.evaluate(([k, v]) => { localStorage.clear(); localStorage.setItem(k, v); }, [SAVE_KEY, JSON.stringify(sv)]);
    await page.goto(base + '/index.html');
    await page.click('button[data-page="race"]');
    return { page, ctx, errors };
  }
  const modeState = page => page.$$eval('.mode-btn', bs => bs.map(b => ({ mode: b.getAttribute('data-mode'), text: b.textContent.trim(), locked: b.classList.contains('locked'), sel: b.classList.contains('sel') })));
  const saved = page => page.evaluate(k => JSON.parse(localStorage.getItem(k)), SAVE_KEY);

  // A. 未解放（rank 0）：ロック表示・押しても切り替わらず案内
  let o = await open(save(WEAKISH, { rank: 0 }));
  let ms = await modeState(o.page); const by = m => ms.find(x => x.mode === m);
  chk('A 未解放：ほかく・チャレンジに🔒', by('capture').locked && by('challenge').locked && /🔒/.test(by('capture').text) && /🔒/.test(by('challenge').text), JSON.stringify(ms.map(m => m.text)));
  chk('A 未解放：ふつう・たいかいは通常表示', !by('free').locked && !by('tour').locked);
  await o.page.click('.mode-btn[data-mode="capture"]');
  let modal = await o.page.$eval('#modal', e => e.textContent);
  chk('A ロック中に押すと案内が出る（チャンピオンになると あそべる）', /チャンピオン/.test(modal) && /あそべるよ/.test(modal), modal.replace(/\s+/g, ' ').slice(0, 60));
  await o.page.click('#helpClose'); ms = await modeState(o.page);
  chk('A ほかくに切り替わらない（ふつうのまま）', by('free').sel && !by('capture').sel && !(await o.page.$('.cap-box')));
  await o.page.click('.mode-btn[data-mode="challenge"]'); await o.page.click('#helpClose'); ms = await modeState(o.page);
  chk('A チャレンジにも切り替わらない', by('free').sel && !by('challenge').sel && !(await o.page.$('#chRow')));
  // 実測：主要ボタン（モード行・スタート）が下のタブより上、スクロール不要
  for (const sz of [{ width: 375, height: 667 }, { width: 390, height: 844 }]) {
    await o.page.setViewportSize(sz); await o.page.waitForTimeout(150);
    const m = await o.page.evaluate(() => { const tab = document.querySelector('button[data-page="race"]').parentElement.getBoundingClientRect(), mr = document.getElementById('modeRow').getBoundingClientRect(), sr = document.getElementById('startRace').getBoundingClientRect(); return { tabTop: tab.top, modeBottom: mr.bottom, startBottom: sr.bottom, startTop: sr.top, scrollH: document.documentElement.scrollHeight, innerH: window.innerHeight }; });
    chk('A ' + sz.width + '×' + sz.height + '：モード行・スタートが下のタブより上（scrollHeight は参考：375×667 は origin/main c3b36b4 でも 776 で同値＝今回の変更ではない）', m.modeBottom <= m.tabTop && m.startBottom <= m.tabTop, JSON.stringify(m));
  }
  chk('A JSエラー0件', o.errors.length === 0, o.errors.join('|')); await o.ctx.close();

  // B. 旧形式 rank 5（rankScheme なし）→ チャンピオンとして使える
  const old = save(WEAKISH, { rank: 5, trophies: 2 }); delete old.rankScheme;
  o = await open(old); ms = await modeState(o.page);
  chk('B 旧 rank 5：ロックなし', !by('capture').locked && !by('challenge').locked && !/🔒/.test(ms.map(m => m.text).join('')), JSON.stringify(ms.map(m => m.text)));
  await o.page.click('.mode-btn[data-mode="capture"]'); ms = await modeState(o.page);
  chk('B 旧 rank 5：ほかくに切り替わる', by('capture').sel);
  await o.page.click('.mode-btn[data-mode="challenge"]'); ms = await modeState(o.page);
  chk('B 旧 rank 5：チャレンジに切り替わる', by('challenge').sel && !!(await o.page.$('#chRow')));
  let sv = await saved(o.page);
  chk('B 保存：rank=6・rankScheme=2・trophies=2', sv.rank === 6 && sv.rankScheme === 2 && sv.trophies === 2, 'rank=' + sv.rank);
  chk('B JSエラー0件', o.errors.length === 0, o.errors.join('|')); await o.ctx.close();

  // C. 救済条件（rank 0 でも解放）
  for (const [name, owned, extra] of [['チャレンジ r1 クリア', WEAKISH, { challenge: { r1: true, r2: false } }], ['チャレンジ r2 クリア', WEAKISH, { challenge: { r1: false, r2: true } }], ['behemoth 所持', { giga: own(1), behemoth: own(1) }, {}], ['surtr 所持', { giga: own(1), surtr: own(1) }, {}], ['yog 所持', { giga: own(1), yog: own(1) }, {}]]) {
    o = await open(save(owned, Object.assign({ rank: 0 }, extra))); ms = await modeState(o.page);
    await o.page.click('.mode-btn[data-mode="capture"]'); ms = await modeState(o.page);
    chk('C 救済（' + name + '）：ロックなし・ほかくに切り替わる', !by('capture').locked && !by('challenge').locked && by('capture').sel);
    chk('C 救済（' + name + '）：JSエラー0件', o.errors.length === 0, o.errors.join('|')); await o.ctx.close();
  }

  // D. 昇級フロー：プラチナ(4)優勝→マスター(5)（まだロック）→マスター優勝→チャンピオン(6)（解放）
  async function lastRace(rank) {
    const x = await open(save(STRONG, { rank, tour: { n: 2, pts: 10 } }));
    await x.page.click('.mode-btn[data-mode="tour"]'); await x.page.click('#startRace');
    await x.page.waitForSelector('#skipBtn:not([style*="none"]), #tourNext', { state: 'visible', timeout: 150000 });
    if (await x.page.$('#skipBtn:not([style*="none"])')) await x.page.click('#skipBtn').catch(() => {});
    await x.page.waitForSelector('#tourNext', { timeout: 60000 });
    x.modal = await x.page.$eval('#modal', e => e.textContent.replace(/\s+/g, ' '));
    return x;
  }
  o = await lastRace(4);
  chk('D プラチナ優勝：「プラチナ → マスター」と昇級表示', /プラチナ → マスター/.test(o.modal) && /昇級|しょうきゅう/.test(o.modal), o.modal.slice(0, 90));
  chk('D マスター昇級時点ではまだ解放の案内なし', !/あそべるように/.test(o.modal));
  sv = await saved(o.page); chk('D 保存 rank=5', sv.rank === 5, 'rank=' + sv.rank);
  await o.page.click('#tourNext'); ms = await modeState(o.page);
  chk('D マスター：ほかく・チャレンジはまだロック', by('capture').locked && by('challenge').locked);
  chk('D JSエラー0件', o.errors.length === 0, o.errors.join('|')); await o.ctx.close();
  o = await lastRace(5);
  chk('D マスター優勝：「マスター → チャンピオン」と昇級表示＋解放の案内', /マスター → チャンピオン/.test(o.modal) && /あそべるように/.test(o.modal), o.modal.slice(0, 120));
  sv = await saved(o.page); chk('D 保存 rank=6（トロフィーは増えない）', sv.rank === 6 && (sv.trophies | 0) === 0, 'rank=' + sv.rank + ' trophies=' + sv.trophies);
  await o.page.click('#tourNext'); ms = await modeState(o.page);
  chk('D チャンピオン到達で ほかく・チャレンジが解放', !by('capture').locked && !by('challenge').locked, JSON.stringify(ms.map(m => m.text)));
  chk('D JSエラー0件', o.errors.length === 0, o.errors.join('|'));
  // E. 大会表示の階級名（マスター）
  await o.ctx.close();
  o = await open(save(WEAKISH, { rank: 5 })); await o.page.click('.mode-btn[data-mode="tour"]');
  const t = await o.page.$eval('#raceBody', e => e.textContent.replace(/\s+/g, ' '));
  chk('E 大会画面にマスターの階級名が表示される', /マスター/.test(t), t.slice(0, 80));
  await o.page.screenshot({ path: '/tmp/champ-master.png' });
  chk('E JSエラー0件', o.errors.length === 0, o.errors.join('|')); await o.ctx.close();

  await browser.close(); srv.close();
  console.log(fails ? '\n不合格 ' + fails + ' 件' : '\n全件合格'); process.exit(fails ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(2); });
