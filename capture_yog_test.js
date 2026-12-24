#!/usr/bin/env node
/*
 * capture_yog_test.js — 捕獲限定シークレット（yog＝ヨグ＝ソトース）の自動テスト（2026-12-19 第C段）
 * 実行: node capture_yog_test.js        終了コード: 全合格=0 / 不合格あり=1
 * しくみ: 一時の静的サーバーで index.html（無改造）を配り、ヘッドレスChromium（Playwright）で捕獲レースを実際に走らせる。
 *   乱数は Math.random をスタックの関数名で差し替える（yogAppears＝出現抽選／applyYogSlot＝枠選び／tryCapture＝捕獲抽選だけ window.__R の値を返し、それ以外は本物の乱数）。
 *   index.html にテスト用フックは入れない。「けっかへ とぶ」でレースを最後まで進めて、結果画面・セーブ・図鑑を読む。
 */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const SAVE_KEY = 'dinoDash_save_v1', INDEX = path.join(__dirname, 'index.html');
function loadPW() {
  for (const t of [process.env.PLAYWRIGHT_MODULE, 'playwright', '/home/hatch/workspace/tools/pw-mcp/node_modules/playwright'].filter(Boolean)) { try { return require(t); } catch (e) {} }
  console.error('Playwright が見つかりません（PLAYWRIGHT_MODULE を指定）'); process.exit(2);
}
const own = (lv, extra) => Object.assign({ count: 1, bonus: 0, lv, exp: 0, roll: [0, 0, 0, 0] }, extra || {});
const FLAGS = { mig999: true, mig2000: true, mig5000: true, migTotsu: true, urPromoRefund: 'done', urPromoRefund2: 'done', urPromoRefund3: 'done' };
const STRONG = { soseiryu: own(30), revelation: own(30), kouryu: own(30) };      // yog（基礎+400）を抜ける最強編成
const WEAK = { teleocrater: own(1), yi: own(1), styraco: own(1) };                // まず抜けない編成
const pad2 = n => String(n).padStart(2, '0'), _d = new Date(), TODAY = _d.getFullYear() + '-' + pad2(_d.getMonth() + 1) + '-' + pad2(_d.getDate());   // 起動時のログインボーナスのモーダルを出さないため lastDaily を今日にする
const save = (owned, extra) => Object.assign({ lastDaily: TODAY, guideDone: true, coins: 5000, owned, registered: Object.fromEntries(Object.keys(owned).map(k => [k, true])), party: Object.keys(owned), secFirst: {}, challenge: { r1: false, r2: false }, rank: 6, rankScheme: 2 }, FLAGS, extra || {});
const results = []; let fails = 0;
const chk = (label, ok, detail) => { results.push({ label, ok: !!ok, detail }); if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + label + (detail !== undefined ? '  [' + detail + ']' : '')); };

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

  // 1回のレース。R = { appear, slot, cap }（undefined の項目は本物の乱数）。戻り値: ページ状態の読み取り結果
  async function run(owned, R, extra) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage(); const errors = [];
    page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push('console: ' + m.text() + ' ' + (m.args().length ? '' : '')); });
    await page.addInitScript((R) => {
      window.__R = R; window.__yogCalls = 0; window.__cm = [];
      document.addEventListener('DOMContentLoaded', () => { new MutationObserver(() => { const e = document.getElementById('commentary'); if (e && e.textContent) window.__cm.push(e.textContent); }).observe(document.body, { childList: true, subtree: true, characterData: true }); }); const real = Math.random.bind(Math);
      Math.random = function () {
        const st = new Error().stack || '';
        if (st.indexOf('yogAppears') >= 0 && window.__R.appear !== undefined) { window.__yogCalls++; return window.__R.appear; }
        if (st.indexOf('applyYogSlot') >= 0 && window.__R.slot !== undefined) return window.__R.slot;
        if (st.indexOf('tryCapture') >= 0 && window.__R.cap !== undefined) return window.__R.cap;
        return real();
      };
    }, R);
    await page.goto(base + '/blank');
    await page.evaluate(([k, v]) => { localStorage.clear(); localStorage.setItem(k, v); }, [SAVE_KEY, JSON.stringify(save(owned, extra))]);
    await page.goto(base + '/index.html');
    await page.click('button[data-page="race"]');
    await page.click('.mode-btn[data-mode="capture"]');
    await page.click('#startRace');
    // 実況（スタート直後）を読む。カウントダウン後に say('start') が出る
    await page.waitForSelector('#commentary:not(:empty)', { timeout: 15000 });
    const cm = (await page.evaluate(() => window.__cm)).join(' || ');   // 実況は次々に書き換わるので、変化を全部ためて読む
    await page.waitForSelector('#skipBtn:not([style*="none"]), .cap-box', { state: 'visible', timeout: 150000 }); if (await page.$('#skipBtn:not([style*="none"])')) await page.click('#skipBtn').catch(() => {});   // 弱い編成は全員が先にゴールして はやおくりにならず、そのまま結果が出る   // 自分がゴールすると自動はやおくり→けっかへ とぶ が出る
    await page.waitForSelector('.cap-box', { timeout: 60000 }).catch(async e => { console.log('DBG', (await page.evaluate(() => document.body.innerText)).replace(/\n+/g,' ').slice(0, 700), errors); throw e; });
    const o = { errors, commentary: cm, yogCalls: await page.evaluate(() => window.__yogCalls) };
    o.capText = await page.$eval('.cap-box', e => e.textContent);
    o.cands = await page.$$eval('.cap-btn', bs => bs.map(b => ({ id: b.getAttribute('data-cap'), rate: (b.querySelector('.cap-rate') || {}).textContent })));
    o.names = await page.$$eval('.race-result ol li', ls => ls.map(l => l.textContent));
    o.page = page; o.ctx = ctx;
    return o;
  }
  const saved = (page) => page.evaluate(k => JSON.parse(localStorage.getItem(k)), SAVE_KEY);

  // ① 強制出現：出現抽選 0（<3%）→ 実況・結果に yog が出る。seen が付き、図鑑は？？？のまま
  let r = await run(STRONG, { appear: 0, slot: 0 });
  chk('① 強制出現：実況に専用文（ヨグ＝ソトース／あらわれた）', /ヨグ.?ソトース/.test(r.commentary) && /あらわれた/.test(r.commentary), r.commentary);
  chk('① 強制出現：結果画面の捕獲欄に出現の知らせ', /ヨグ.?ソトース.*でたよ|出たよ/.test(r.capText.replace(/\s/g, '')) || /ヨグ/.test(r.capText), r.capText.slice(0, 40));
  chk('① 強制出現：レース相手3体のうち yog が1体', r.names.filter(n => /ヨグ/.test(n)).length === 1, r.names.join(' / '));
  let sv = await saved(r.page);
  chk('⑥ seen.yog が出現時点で true', sv.seen && sv.seen.yog === true);
  chk('⑥ まだ registered/owned に入っていない', !sv.registered.yog && !sv.owned.yog);
  await r.page.click('button[data-page="dex"]');
  const dexHTML = await r.page.$eval('body', b => b.innerText);
  chk('⑥ 図鑑に「ヨグ＝ソトース」の名前は出ない（？？？のまま）', !/ヨグ/.test(await r.page.$eval('#dexBody, #dex, body', e => e.innerText).catch(() => dexHTML)));
  chk('ページエラー0件', r.errors.length === 0, r.errors.join('|'));
  // ③ 強い編成：抜いて勝った時だけ候補に出る（yog が後ろ）
  const myPos = r.names.findIndex(n => /あなた/.test(n)), yogPos = r.names.findIndex(n => /ヨグ/.test(n));
  const yogCand = r.cands.find(c => c.id === 'yog');
  chk('③ yog が自分より後ろ ⇔ 候補に出る', (yogPos > myPos) === !!yogCand, 'me=' + (myPos + 1) + '位 yog=' + (yogPos + 1) + '位 候補=' + JSON.stringify(r.cands.map(c => c.id)));
  await r.ctx.close();

  // ③ 弱い編成：yog に抜かれる（候補に出ない）ことを複数回確認
  let weakOk = 0, weakN = 3;
  for (let i = 0; i < weakN; i++) { const w = await run(WEAK, { appear: 0, slot: 0 }); const me = w.names.findIndex(n => /あなた/.test(n)), yg = w.names.findIndex(n => /ヨグ/.test(n)); if (yg < me && !w.cands.some(c => c.id === 'yog')) weakOk++; await w.ctx.close(); }
  chk('③ 弱い編成では yog に抜かれ、候補に出ない（' + weakN + '回）', weakOk === weakN, weakOk + '/' + weakN);

  // ② 所持済みでは出現しない：出現乱数を常に0にしても出ない（乱数も使わない）
  r = await run(Object.assign({}, STRONG, { yog: own(1) }), { appear: 0, slot: 0 });
  chk('② 所持済みなら強制出現でも出ない（相手に yog なし）', !r.names.some(n => /ヨグ/.test(n)) && !/ヨグ/.test(r.commentary), r.names.join(' / '));
  chk('② 所持済みなら出現乱数を引かない', r.yogCalls === 0, 'calls=' + r.yogCalls);
  await r.ctx.close();
  // ② 出現乱数が 3% 以上なら出ない（境界）
  r = await run(STRONG, { appear: 0.03, slot: 0 });
  chk('出現乱数 0.03 ちょうどでは出ない（<3% のみ）', !r.names.some(n => /ヨグ/.test(n)), r.names.join(' / '));
  await r.ctx.close();
  r = await run(STRONG, { appear: 0.0299, slot: 0.99 });
  chk('出現乱数 0.0299 で出る・最後の枠にも入る', r.names.filter(n => /ヨグ/.test(n)).length === 1, r.names.join(' / '));
  await r.ctx.close();

  // ④⑤ 捕獲抽選：強い編成で yog を後ろにするまで再試行（出現は強制）。率の表示=20%、cap=0.1999 で成功／0.2 で失敗
  async function tryUntilCand(owned, R) {
    for (let i = 0; i < 12; i++) { const x = await run(owned, R); if (x.cands.some(c => c.id === 'yog')) return x; await x.ctx.close(); }
    return null;
  }
  let a = await tryUntilCand(STRONG, { appear: 0, slot: 0, cap: 0.1999 });
  if (!a) chk('④ 強い編成で yog を抜く（12回以内）', false);
  else {
    const rate = a.cands.find(c => c.id === 'yog').rate;
    chk('④ 候補ボタンの成功率表示が 20%（1位でも +10% されない）', /20%/.test(rate), rate);
    await a.page.click('.cap-btn[data-cap="yog"]');
    await a.page.waitForSelector('#capOk');
    const modal = await a.page.$eval('#modal', e => e.textContent);
    chk('④ 乱数 0.1999 で成功（つかまえた）', /つかまえた/.test(modal), modal.slice(0, 30));
    sv = await saved(a.page); const y = sv.owned.yog || {};
    chk('⑤ 成功で Lv1・凸0（count1）・exp0・bonus0 で加入', y.count === 1 && y.lv === 1 && y.exp === 0 && y.bonus === 0 && !y.shiny, JSON.stringify({ count: y.count, lv: y.lv, exp: y.exp, bonus: y.bonus, shiny: y.shiny }));
    chk('⑤ roll(4つ)と pers を持つ・registered.yog', Array.isArray(y.roll) && y.roll.length === 4 && !!y.pers && sv.registered.yog === true, JSON.stringify(y.roll));
    chk('⑤ 初回SECボーナス1000コインなし（特別シークレットの扱い）。ほかく賞金は一律100なので 5000+100（2026-12-19 仕様変更で期待値更新）', sv.coins === 5100, 'coins=' + sv.coins);
    await a.page.click('#capOk');
    await a.ctx.close();
    // ⑤ 加入後は出現しない（保存したセーブを引き継いで強制出現させても出ない）
    const owned2 = Object.assign({}, STRONG, { yog: own(1) });
    const b = await run(owned2, { appear: 0, slot: 0 });
    chk('⑤ 捕獲後は強制出現でも出ない', !b.names.some(n => /ヨグ/.test(n)), b.names.join(' / ')); await b.ctx.close();
  }
  a = await tryUntilCand(STRONG, { appear: 0, slot: 0, cap: 0.2 });
  if (!a) chk('④ 失敗側：強い編成で yog を抜く', false);
  else {
    await a.page.click('.cap-btn[data-cap="yog"]'); await a.page.waitForSelector('#capOk');
    const modal = await a.page.$eval('#modal', e => e.textContent);
    chk('④ 乱数 0.2 で失敗（にげられてしまった）', /にげられてしまった/.test(modal), modal.slice(0, 30));
    sv = await saved(a.page);
    chk('④ 失敗：所持も登録も増えず、コインも減らない（ペナルティなし）。seen は残る', !sv.owned.yog && !sv.registered.yog && sv.coins >= 5000 && sv.seen.yog === true, 'coins=' + sv.coins);
    await a.ctx.close();
  }
  // 通常の野生の捕獲率は従来どおり（1位+10%）：yog 以外の候補で確認
  const n = await run(STRONG, { appear: 1 });   // 出現しない
  chk('通常の野生：出現乱数が高ければ yog は出ず、候補の率は新レート表示（基本N95/R80/SR55/SSR35、1位+10pt後 N95/R90/SR65/SSR45）', !n.names.some(x => /ヨグ/.test(x)) && n.cands.every(c => /(?<!\d)(?:95|90|80|65|55|45|35)%/.test(c.rate)), JSON.stringify(n.cands.map(c => c.id + ':' + c.rate)));
  await n.ctx.close();

  await browser.close(); srv.close();
  console.log('\n結果: ' + (results.length - fails) + '/' + results.length + ' 合格');
  process.exit(fails ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(1); });
