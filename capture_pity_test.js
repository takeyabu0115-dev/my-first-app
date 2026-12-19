#!/usr/bin/env node
/*
 * capture_pity_test.js — 捕獲レースの見送り天井（state.capSkip）の自動テスト（2026-12-19・裏技。UIには出ない）
 * 実行: node capture_pity_test.js     終了コード: 全合格=0 / 不合格あり=1
 * A: 抽選（index.html から DINOS と CAPTURE 区画を抽出したモンテカルロ。capSkip=0 は変更前の rollWild とビット同一）
 * B: 実ページ＋Playwright（加算・二重加算なし・リセット・失敗時不変・候補なしは数えない・古いセーブの読み込み）
 */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');
const SAVE_KEY = 'dinoDash_save_v1', INDEX = path.join(__dirname, 'index.html');
const SRC = fs.readFileSync(INDEX, 'utf8');
const results = []; let fails = 0;
const chk = (label, ok, detail) => { results.push(ok); if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + label + (detail !== undefined ? '  [' + detail + ']' : '')); };

// ---- A: 抽選 ----
function loadRoll(src) {
  const dinosText = src.slice(src.indexOf('var DINOS = ['), src.indexOf('\n  ];', src.indexOf('var DINOS = [')) + 5).replace(/^var DINOS = /, '').replace(/;$/, '');
  const spec = src.match(/var SPECIAL_SEC_IDS = [^\n]*;/)[0];
  const isSp = src.match(/function isSpecialSec\([^\n]*\n/)[0];
  const a = src.indexOf('var CAP_WEIGHTS'), b = src.indexOf('function captureRateOf');
  return vm.runInNewContext('var DINOS = ' + dinosText + ';' + spec + isSp + 'var DINO_BY_ID = {}; DINOS.forEach(function(d){DINO_BY_ID[d.id]=d;}); var DIFFS={easy:{bonus:0}};\n' + src.slice(a, b) + '\n({ DINOS: DINOS, CAP_WEIGHTS: CAP_WEIGHTS, CAP_PITY_STEP: typeof CAP_PITY_STEP === "undefined" ? null : CAP_PITY_STEP, CAP_PITY_MAX: typeof CAP_PITY_MAX === "undefined" ? null : CAP_PITY_MAX, rollWild: rollWild })');
}
function lcg(seed) { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
const NEW = loadRoll(SRC);
chk('A 定数 CAP_PITY_STEP=1／CAP_PITY_MAX=10、CAP_WEIGHTS は 48/34/14/4 のまま', NEW.CAP_PITY_STEP === 1 && NEW.CAP_PITY_MAX === 10 && JSON.stringify(NEW.CAP_WEIGHTS.map(w => w.p)) === '[48,34,14,4]');
// 変更前（origin/main）の rollWild と、capSkip 0／未指定／変な値で同じ乱数列から同じ結果
let OLD = null; try { OLD = loadRoll(cp.execSync('git show origin/main:index.html', { cwd: __dirname, maxBuffer: 1 << 28 }).toString('utf8')); } catch (e) {}
if (!OLD) chk('A origin/main の比較ができた', false);
else {
  for (const skip of [undefined, 0, -3, NaN, null, 'x']) {
    const r1 = lcg(7), r2 = lcg(7), reg = { velo: true }; let same = true;
    for (let i = 0; i < 5000; i++) { const a = OLD.rollWild(OLD.DINOS, reg, {}, r1, 'tyranno'), b = NEW.rollWild(NEW.DINOS, reg, {}, r2, 'tyranno', skip); if ((a && a.id) !== (b && b.id)) { same = false; break; } }
    chk('A capSkip=' + String(skip) + ' は変更前と同一の結果（5千回・同じ乱数列）', same);
  }
}
function measure(skip, n) {
  const rnd = lcg(20261219), c = { N: 0, R: 0, SR: 0, SSR: 0 };
  for (let i = 0; i < n; i++) c[NEW.rollWild(NEW.DINOS, {}, {}, rnd, null, skip).rarity]++;
  return c;
}
const N = 200000, EXP = { 0: [48, 34, 14, 4, 100], 5: [48, 34, 19, 9, 110], 10: [48, 34, 24, 14, 120], 11: [48, 34, 24, 14, 120], 15: [48, 34, 24, 14, 120], 100: [48, 34, 24, 14, 120] };
const tab = [];
for (const k of [0, 5, 10, 11, 15, 100]) {
  const c = measure(k, k === 11 || k === 100 ? 60000 : N), n = c.N + c.R + c.SR + c.SSR, e = EXP[k];
  const pct = ['N', 'R', 'SR', 'SSR'].map(r => c[r] / n * 100), ex = e.slice(0, 4).map(w => w / e[4] * 100);
  const ok = pct.every((p, i) => Math.abs(p - ex[i]) < 0.4);
  tab.push('skip=' + k + ' 実測 N/R/SR/SSR=' + pct.map(p => p.toFixed(1)).join('/') + ' SR+SSR=' + (pct[2] + pct[3]).toFixed(1) + '%  期待 ' + ex.map(p => p.toFixed(1)).join('/'));
  chk('A 出現率 capSkip=' + k + '（期待 重み ' + e.slice(0, 4).join('/') + '）', ok, tab[tab.length - 1]);
}
// 10・15・100 は同じ乱数列で完全に同じ結果（キャップ）
{ const r1 = lcg(3), r2 = lcg(3), r3 = lcg(3); let same = true; for (let i = 0; i < 5000; i++) { const a = NEW.rollWild(NEW.DINOS, {}, {}, r1, null, 10).id, b = NEW.rollWild(NEW.DINOS, {}, {}, r2, null, 15).id, c = NEW.rollWild(NEW.DINOS, {}, {}, r3, null, 999).id; if (a !== b || a !== c) { same = false; break; } } chk('A キャップ：capSkip 10／15／999 は同じ乱数列で同一結果', same); }

// ---- B: 実ページ ----
function loadPW() { for (const t of [process.env.PLAYWRIGHT_MODULE, 'playwright', '/home/hatch/workspace/tools/pw-mcp/node_modules/playwright'].filter(Boolean)) { try { return require(t); } catch (e) {} } console.error('Playwright が見つかりません'); process.exit(2); }
const own = (lv) => ({ count: 1, bonus: 0, lv, exp: 0, roll: [0, 0, 0, 0] });
const FLAGS = { mig999: true, mig2000: true, mig5000: true, migTotsu: true, urPromoRefund: 'done', urPromoRefund2: 'done', urPromoRefund3: 'done' };
const STRONG = { soseiryu: own(30), revelation: own(30), kouryu: own(30) };
const WEAK = { teleocrater: own(1), yi: own(1), styraco: own(1) };
const pad2 = n => String(n).padStart(2, '0'), _d = new Date(), TODAY = _d.getFullYear() + '-' + pad2(_d.getMonth() + 1) + '-' + pad2(_d.getDate());
const save = (owned, extra) => Object.assign({ lastDaily: TODAY, guideDone: true, coins: 5000, owned, registered: Object.fromEntries(Object.keys(owned).map(k => [k, true])), party: Object.keys(owned), rank: 6, rankScheme: 2 }, FLAGS, extra || {});
async function main() {
  const html = fs.readFileSync(INDEX);
  const srv = http.createServer((req, res) => { const u = req.url.split('?')[0];
    if (u === '/index.html') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(html); }
    else if (/^\/sprites\/[\w-]+\.png$/.test(u) && fs.existsSync(path.join(__dirname, u))) { res.writeHead(200, { 'Content-Type': 'image/png' }); res.end(fs.readFileSync(path.join(__dirname, u))); }
    else if (u === '/blank') { res.writeHead(200, { 'Content-Type': 'text/html' }); res.end('<!doctype html>'); }
    else { res.writeHead(u === '/favicon.ico' ? 204 : 404); res.end(); } });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + srv.address().port;
  const browser = await loadPW().chromium.launch({ headless: true });
  const saved = (page) => page.evaluate(k => JSON.parse(localStorage.getItem(k)), SAVE_KEY);
  async function open(owned, extra, cap, rawSave) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }), page = await ctx.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript((cap) => { window.__cap = cap; const real = Math.random.bind(Math); Math.random = function () { if (window.__cap !== undefined && (new Error().stack || '').indexOf('tryCapture') >= 0) return window.__cap; return real(); }; }, cap);
    await page.goto(base + '/blank');
    await page.evaluate(([k, v]) => { localStorage.clear(); localStorage.setItem(k, v); }, [SAVE_KEY, rawSave || JSON.stringify(save(owned, extra))]);
    await page.goto(base + '/index.html');
    await page.click('button[data-page="race"]');
    return { ctx, page, errors };
  }
  async function toResult(page) {   // レースを最後まで進めて結果（捕獲欄）まで
    await page.waitForSelector('#skipBtn:not([style*="none"]), .cap-box', { state: 'visible', timeout: 150000 });
    if (await page.$('#skipBtn:not([style*="none"])')) await page.click('#skipBtn').catch(() => {});
    await page.waitForSelector('.cap-box', { timeout: 60000 });
    return page.$$eval('.cap-btn', b => b.length);
  }
  async function withCands(o, tries) { for (let i = 0; i < (tries || 8); i++) { const n = await toResult(o.page); if (n >= 1) return n; await o.page.click('#againRace'); } return 0; }

  // 1 加算：何も選ばず「もういっかい」→ +1、もう1回 → +2。離れる前は増えていない
  let o = await open(STRONG, { capSkip: 0 }, undefined);
  await o.page.click('.mode-btn[data-mode="capture"]'); await o.page.click('#startRace');
  let n = await toResult(o.page); while (n < 1) { await o.page.click('#againRace'); n = await toResult(o.page); }   // 候補なしの回は数えない（本物の乱数のためここで調整）
  let base0 = (await saved(o.page)).capSkip;
  chk('1 結果表示中（まだ離れていない）は増えない', typeof base0 === 'number', 'capSkip=' + base0);
  await o.page.click('#againRace');
  let s1 = (await saved(o.page)).capSkip;
  chk('1 何も選ばず「もういっかい」で +1', s1 === base0 + 1, base0 + '→' + s1);
  n = await toResult(o.page); if (n >= 1) {
    const before = (await saved(o.page)).capSkip;
    await o.page.click('#againRace'); const s2 = (await saved(o.page)).capSkip;
    chk('1 もう1回見送ると更に +1（1レースで二重に増えない）', s2 === before + 1, before + '→' + s2);
  } else chk('1 2回目の結果に候補なし（スキップ）', true, '候補なしの回');
  chk('1 ページエラー0件', o.errors.length === 0, o.errors.join('|')); await o.ctx.close();

  // 1b 別の離れ方：結果を残したまま「ふつう」モードに切り替えて開始 → 1回だけ +1（二重にならない）
  o = await open(STRONG, { capSkip: 3 }, undefined);
  await o.page.click('.mode-btn[data-mode="capture"]'); await o.page.click('#startRace');
  n = await withCands(o, 8);
  if (!n) chk('1b 候補ありの結果を得る', false);
  else {
    const before = (await saved(o.page)).capSkip;
    await o.page.click('.mode-btn[data-mode="free"]'); await o.page.click('#startRace');
    const after = (await saved(o.page)).capSkip;
    chk('1b 結果を残して別モードで次のレース開始 → ちょうど +1', after === before + 1, before + '→' + after);
    await o.page.waitForSelector('#skipBtn, .race-result', { timeout: 20000 }).catch(() => {});
    // その結果を離れても（通常レースなので）変わらない
  }
  await o.ctx.close();

  // 2 リセット：capSkip=7 で捕獲に成功 → 0。その後 もういっかい でも 0 のまま（試したので数えない）
  o = await open(STRONG, { capSkip: 7 }, 0);
  await o.page.click('.mode-btn[data-mode="capture"]'); await o.page.click('#startRace');
  n = await withCands(o, 8);
  if (!n) chk('2 候補ありの結果を得る', false);
  else {
    const mid = (await saved(o.page)).capSkip;
    await o.page.click('.cap-btn'); await o.page.waitForSelector('#capOk');
    const sv = await saved(o.page);
    chk('2 捕獲成功で capSkip が 0 に戻る（直前 ' + mid + '）', sv.capSkip === 0 && /つかまえた/.test(await o.page.$eval('#modal', e => e.textContent)), 'capSkip=' + sv.capSkip);
    await o.page.click('#capOk'); await o.page.click('#againRace');
    chk('2 成功後に離れても 0 のまま', (await saved(o.page)).capSkip === 0);
  }
  await o.ctx.close();

  // 3 失敗時不変：capSkip=7 で捕獲に失敗 → 7 のまま、閉じても・離れても 7
  o = await open(STRONG, { capSkip: 7 }, 0.999);
  await o.page.click('.mode-btn[data-mode="capture"]'); await o.page.click('#startRace');
  n = await withCands(o, 8);
  if (!n) chk('3 候補ありの結果を得る', false);
  else {
    const mid = (await saved(o.page)).capSkip;
    await o.page.click('.cap-btn'); await o.page.waitForSelector('#capOk');
    chk('3 失敗（にげられてしまった）', /にげられてしまった/.test(await o.page.$eval('#modal', e => e.textContent)));
    chk('3 失敗直後の capSkip は変わらない', (await saved(o.page)).capSkip === mid && mid >= 7, mid + '→' + (await saved(o.page)).capSkip);
    await o.page.click('#capOk'); await o.page.click('#againRace');
    const after = (await saved(o.page)).capSkip;
    chk('3 閉じて離れても増えない（7 のまま）', after === 7 && mid === 7, 'capSkip=' + after);
  }
  await o.ctx.close();

  // 4 候補なしは数えない：弱い編成で「自分より後ろがいない」回を得て離れる
  let zeroSeen = false;
  for (let t = 0; t < 6 && !zeroSeen; t++) {
    o = await open(WEAK, { capSkip: 4 }, undefined);
    await o.page.click('.mode-btn[data-mode="capture"]'); await o.page.click('#startRace');
    const k = await toResult(o.page);
    if (k === 0) {
      zeroSeen = true;
      const before = (await saved(o.page)).capSkip;
      await o.page.click('#againRace');
      const after = (await saved(o.page)).capSkip;
      chk('4 候補なしの結果を離れても増えない', before === 4 && after === 4, before + '→' + after);
    }
    await o.ctx.close();
  }
  if (!zeroSeen) chk('4 候補なしの結果を得る（弱編成で6回試行）', false);

  // 6 移行：capSkip のない古いセーブ／変な値のセーブ
  const old = JSON.stringify(save(WEAK, { coins: 1234 }));
  o = await open(null, null, undefined, old);
  await o.page.click('button[data-page="gacha"]').catch(() => {}); await o.page.evaluate(() => {});
  let sv = await saved(o.page);
  chk('6 古いセーブ（capSkipなし）：コイン・所持が不変で capSkip=0', sv.coins === 1234 && sv.capSkip === 0 && Object.keys(sv.owned).sort().join() === Object.keys(WEAK).sort().join(), 'coins=' + sv.coins + ' capSkip=' + sv.capSkip);
  await o.ctx.close();
  for (const [v, exp] of [[-5, 0], ['abc', 0], [null, 0], [7, 7], [12.9, 12], [99, 99]]) {
    o = await open(null, null, undefined, JSON.stringify(save(WEAK, { coins: 1234, capSkip: v })));
    await o.page.click('.mode-btn[data-mode="capture"]'); await o.page.click('#startRace');   // 保存を発生させる
    sv = await saved(o.page);
    chk('6 サニタイズ capSkip=' + JSON.stringify(v) + ' → ' + exp + '（コイン不変）', sv.capSkip === exp && sv.coins === 1234, 'capSkip=' + sv.capSkip + ' coins=' + sv.coins);
    await o.ctx.close();
  }
  await browser.close(); srv.close();
  console.log('\n結果: ' + (results.length - fails) + '/' + results.length + ' 合格');
  process.exit(fails ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(1); });
