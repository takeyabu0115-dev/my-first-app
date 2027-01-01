#!/usr/bin/env node
/*
 * save_migration_test.js — セーブ移行の自動テスト（古いセーブ見本を、実際の index.html に読み込ませて検証する）
 *
 * 実行（1コマンド）:   node save_migration_test.js
 *   ログも残す場合:   node save_migration_test.js | tee core-out/save-migration-test.log
 * 終了コード: 全フィクスチャ合格＝0 ／ 1つでも不合格＝1 ／ 実行中の例外＝2 ／ 実行できなかった（メモリ不足・ロック待ちタイムアウト）＝3
 *   ※ 3 はゲート不合格ではない（検証を始められなかった）。出力に「ゲート未実行」と出る。「結果:」行は出ない。
 * 実行の仕方（2026-12-22 メモリ対策。検証内容・フィクスチャ・合否基準は不変）:
 *   1) 開始前と各チャンク前に MemAvailable を確認（開始閾値 既定750MB 未満なら15秒間隔で最大10分待つ。不足のままなら終了コード3）
 *   2) ゲートの排他ロック（/tmp/dinodash-save-migration-gate.lock。PID記録。持ち主が死んでいれば奪取。待ちは最大10分、取れなければ終了コード3）
 *   3) Chromium は軽量オプションで起動（--single-process は使わない）
 *   4) フィクスチャを10件ずつのチャンクに分け、チャンクごとにブラウザを起動し直す
 *   メモリ閾値の解決順（2026-12-25 直接参照化。拓也の決定、監査 REQ-20261225-002 指摘5）: 環境変数 ＞ 共通設定ファイル ＞ 組み込み既定値
 *     開始閾値: GATE_MEM_MIN_MB → conf の MEM_GATE_START_MB → 750 ／ 打ち切り: GATE_MEM_ABORT_MB → conf の MEM_GATE_ABORT_MB → 150
 *     共通設定ファイルは既定 /home/hatch/hooks/mem-thresholds.conf（環境変数 MEM_THRESHOLDS_CONF で差し替え可。KEY=VALUE 行のみ読む）。
 *     読めない・キーが無い・数値でない場合は黙って組み込み既定値へ。起動直後に「メモリ閾値: …（出所 env／conf／default）」を1行出す。
 *   試験用の環境変数: GATE_MEM_MIN_MB／GATE_MEM_ABORT_MB／MEM_THRESHOLDS_CONF／GATE_MEM_WAIT_SEC（既定600）／GATE_MEM_POLL_SEC（既定15）／GATE_LOCK_WAIT_SEC（既定600）／GATE_LOCK_FILE
 *
 * しくみ: 一時の静的サーバーで index.html（無改造・読むだけ）を配り、ヘッドレスChromium（Playwright）で開く。
 *   見本セーブを localStorage['dinoDash_save_v1'] に入れてからページを読み込み、ゲーム自身の loadState／stateFromRaw
 *   が走った結果を localStorage から読み戻して検証する（移行ロジックの複製は持たない）。
 *   index.html に検証用フックは入れない。読み込みだけでは保存されないセーブ（移行フラグが全部立っている場合）は、
 *   難易度ボタンを1回押して通常の saveState を走らせ、メモリ上の状態を書き出させてから読む。
 *   そのあと2回再読み込みして、コイン・カケラ・星・所持が増減しない（移行が1回だけ）ことも確認する。
 *
 * 合格ライン（ユーザー方針 2026-12-13：保持が絶対なのは「コイン数」と「所持恐竜」だけ）:
 *   共通: ページのJSエラー0件／コインが減らない／所持恐竜が1体も消えない・かぶり数が減らない／再読み込みで変化しない
 *   個別: 星の切り詰め・カケラ返却の数（下の各フィクスチャに期待値を書いてある）、黄龍加入の境界
 *   ※ レベル・星・カケラ・実績などは「変わってよい」ので共通の合格条件には入れない（個別の期待値だけ確認）。
 *   2027-01-01 ダイナソーロード（保存項目 roadBest＝最高連勝数 を1つ追加）: フィクスチャの件数（47）は変えず、既存フィクスチャに検査項目を足す（ゲートCIが件数 47/47 を確認するため）。
 *     共通: roadBest が 0以上の整数／見本に roadBest が無い旧セーブは 0 で読める／再読み込み2回で変わらない。個別: 10e に 12 を持たせて そのまま読み書きされる、9c（-3）・9d（"7" 文字列）は 0。
 *     コイン・所持恐竜の保持は従来の共通検査がそのまま全フィクスチャ（roadBest 入りの 10e・9c・9d を含む）に掛かる。
 *
 * 前提: Playwright の node モジュールと Chromium が必要。見つけ方の順番:
 *   環境変数 PLAYWRIGHT_MODULE（パス）→ require('playwright') → 既知の場所（下の CANDIDATES）
 * 結果の見方: 各フィクスチャごとに PASS／FAIL と検査項目の内訳を表示。最後に合計。FAIL の行に期待値と実測値が出る。
 */
'use strict';
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');

const SAVE_KEY = 'dinoDash_save_v1';
const INDEX_PATH = path.join(__dirname, 'index.html');
const CANDIDATES = [
  '/home/hatch/workspace/tools/pw-mcp/node_modules/playwright',
  '/home/hatch/workspace/tools/pw-mcp/node_modules/playwright-core',
  '/home/hatch/.npm/_npx/e41f203b7505f1fb/node_modules/playwright',
];
function loadPlaywright() {
  const tries = [process.env.PLAYWRIGHT_MODULE, 'playwright', 'playwright-core'].concat(CANDIDATES).filter(Boolean);
  for (const t of tries) { try { return require(t); } catch (e) { /* 次へ */ } }
  console.error('Playwright が見つかりません。PLAYWRIGHT_MODULE=<playwrightのパス> を指定してください。');
  process.exit(2);
}

// ---------- 実行の仕方（メモリ対策 2026-12-22）: 空きメモリ確認・排他ロック ----------
const EXIT_NOT_RUN = 3;   // 検証を始められなかった（ゲート不合格とは別）
// メモリ閾値の解決：環境変数 ＞ 共通設定ファイル ＞ 組み込み既定値（出所も返す）
const MEM_CONF_PATH = process.env.MEM_THRESHOLDS_CONF || '/home/hatch/hooks/mem-thresholds.conf';
const memConf = (() => {
  const o = {};
  try {
    for (const line of fs.readFileSync(MEM_CONF_PATH, 'utf8').split('\n')) {
      const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)=([^#\s]*)/.exec(line);
      if (m) o[m[1]] = m[2];
    }
  } catch (e) { /* 読めなければ既定値へ（ゲートの起動を妨げない） */ }
  return o;
})();
function resolveMB(envName, confKey, dflt) {
  const pos = (v) => v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : null;
  const e = pos(process.env[envName]); if (e !== null && Number(process.env[envName])) return { mb: e, src: 'env' };
  const c = pos(memConf[confKey]); if (c !== null) return { mb: c, src: 'conf' };
  return { mb: dflt, src: 'default' };
}
const MEM_MIN = resolveMB('GATE_MEM_MIN_MB', 'MEM_GATE_START_MB', 750);
const MEM_MIN_MB = MEM_MIN.mb;
const MEM_WAIT_SEC = Number(process.env.GATE_MEM_WAIT_SEC || 600);
const MEM_POLL_SEC = Number(process.env.GATE_MEM_POLL_SEC || 15);
const LOCK_WAIT_SEC = Number(process.env.GATE_LOCK_WAIT_SEC || 600);
const LOCK_POLL_SEC = 5;
const LOCK_FILE = process.env.GATE_LOCK_FILE || path.join(os.tmpdir(), 'dinodash-save-migration-gate.lock');
const CHUNK_SIZE = 10;
const CHROMIUM_ARGS = ['--disable-dev-shm-usage', '--disable-gpu', '--disable-extensions', '--disable-background-networking', '--disable-sync'];
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const memAvailMB = () => {
  try { const m = /^MemAvailable:\s+(\d+) kB/m.exec(fs.readFileSync('/proc/meminfo', 'utf8')); return m ? Math.floor(Number(m[1]) / 1024) : null; }
  catch (e) { return null; }
};
function notRun(reason) {
  printMemSummary();
  console.log('\n【ゲート未実行】' + reason + '\nこれはゲートの不合格ではありません（検証を始められなかっただけ）。メモリが空いてからもう一度実行してください。終了コード ' + EXIT_NOT_RUN);
  process.exit(EXIT_NOT_RUN);
}
// MemAvailable が閾値以上になるまで待つ（最大 MEM_WAIT_SEC）。読めない環境（/proc なし）は確認をスキップ
async function waitForMemory(label) {
  const first = memAvailMB();
  if (first === null) { console.log('メモリ確認(' + label + '): /proc/meminfo を読めないためスキップ'); return; }
  if (first >= MEM_MIN_MB) { console.log('メモリ確認(' + label + '): MemAvailable=' + first + 'MB（閾値 ' + MEM_MIN_MB + 'MB）OK'); return; }
  const t0 = Date.now();
  console.log('メモリ確認(' + label + '): MemAvailable=' + first + 'MB が閾値 ' + MEM_MIN_MB + 'MB 未満のため待機します（' + MEM_POLL_SEC + '秒ごとに再確認、最大' + MEM_WAIT_SEC + '秒）');
  for (;;) {
    const waited = Math.round((Date.now() - t0) / 1000);
    if (waited >= MEM_WAIT_SEC) notRun('メモリ不足: ' + waited + '秒待っても MemAvailable=' + memAvailMB() + 'MB（開始時 ' + first + 'MB）で閾値 ' + MEM_MIN_MB + 'MB に届きませんでした。');
    await sleep(Math.min(MEM_POLL_SEC * 1000, Math.max(100, (MEM_WAIT_SEC - waited) * 1000)));
    const now = memAvailMB();
    if (now === null || now >= MEM_MIN_MB) { console.log('メモリ確認(' + label + '): 待機 ' + Math.round((Date.now() - t0) / 1000) + '秒、開始時 MemAvailable=' + first + 'MB → 現在 ' + now + 'MB OK'); return; }
  }
}
// ---------- 守り①②③（監査 REQ-20261223-001, 2026-12-23。検証内容・フィクスチャ・合否基準は不変） ----------
//  ① ゲート自身と Chromium（子孫すべて）の oom_score_adj を 1000 にする（メモリ不足の時に真っ先に落とされるのをゲートにする）
//  ② ブラウザ起動中は MemAvailable を1秒間隔で監視し、ABORT_MB 未満なら後始末（子孫を強制終了・一時プロフィール削除・ロック解放）して終了コード3
//  ③ MemAvailable を1秒間隔で記録し、開始時・最低値・終了時（＋チャンク別の落ち込みとゲート全体PSSのピーク、メモリ上位3プロセス）を出力
const ABORT = resolveMB('GATE_MEM_ABORT_MB', 'MEM_GATE_ABORT_MB', 150);
const ABORT_MB = ABORT.mb;
console.log('メモリ閾値: 開始=' + MEM_MIN_MB + 'MB(' + MEM_MIN.src + ')／打ち切り=' + ABORT_MB + 'MB(' + ABORT.src + ')');
const OOM_ADJ = '1000';
const MON_INTERVAL_MS = 1000;
const mon = { t0: 0, samples: 0, start: null, min: null, minAtSec: null, minChunk: null, end: null, timer: null, chunk: 0, chunks: {}, minTop: null, startTop: null, endTop: null, oom: {}, aborted: null, bStart: null, bMin: null, bMax: null, bEnd: null, swIn0: null, swOut0: null, swIn: null, swOut: null, psiSome: null, psiFull: null };
let browserUp = false;
function listProcs() {
  const r = [];
  let ds = []; try { ds = fs.readdirSync('/proc'); } catch (e) { return r; }
  for (const d of ds) {
    if (!/^\d+$/.test(d)) continue;
    try { const s = fs.readFileSync('/proc/' + d + '/stat', 'utf8'); const rest = s.slice(s.lastIndexOf(')') + 2).split(' '); r.push({ pid: Number(d), ppid: Number(rest[1]), comm: s.slice(s.indexOf('(') + 1, s.lastIndexOf(')')) }); } catch (e) { /* 消えた */ }
  }
  return r;
}
function descendants() {   // このプロセスの子孫（Chromium本体・zygote・renderer・Playwrightドライバ等）
  const all = listProcs(), kids = {};
  all.forEach(p => { (kids[p.ppid] = kids[p.ppid] || []).push(p); });
  const out = [], q = [process.pid];
  while (q.length) (kids[q.shift()] || []).forEach(p => { out.push(p); q.push(p.pid); });
  return out;
}
// ゲート自身＋子孫すべてへ oom_score_adj=1000 を書き、読み戻して数える（値を上げるだけなので権限不要）
function oomSweep() {
  const targets = [{ pid: process.pid, comm: 'node(gate)' }].concat(descendants());
  let ok = 0; const byComm = {};
  targets.forEach(p => {
    let v = null;
    try { fs.writeFileSync('/proc/' + p.pid + '/oom_score_adj', OOM_ADJ); } catch (e) { /* 消えた/権限なし→下の読み戻しで判定 */ }
    try { v = fs.readFileSync('/proc/' + p.pid + '/oom_score_adj', 'utf8').trim(); } catch (e) { return; }   // 読めない＝既に終了
    const c = byComm[p.comm] = byComm[p.comm] || { n: 0, ok: 0 };
    c.n++; if (v === OOM_ADJ) { c.ok++; ok++; }
  });
  const total = Object.values(byComm).reduce((a, c) => a + c.n, 0);
  return { total, ok, byComm };
}
const oomText = (r) => r.ok + '/' + r.total + ' が 1000（' + Object.keys(r.byComm).map(k => k + ' ' + r.byComm[k].ok + '/' + r.byComm[k].n).join('、') + '）';
const pssMB = (pid) => { try { const m = /^Pss:\s+(\d+) kB/m.exec(fs.readFileSync('/proc/' + pid + '/smaps_rollup', 'utf8')); return m ? Number(m[1]) / 1024 : 0; } catch (e) { return 0; } };
function topProcs() {   // システム全体のメモリ使用量（RSS）上位3プロセス
  const pg = 4096, r = [];
  listProcs().forEach(p => { try { const rss = Number(fs.readFileSync('/proc/' + p.pid + '/statm', 'utf8').split(' ')[1]) * pg / 1048576; r.push({ pid: p.pid, name: p.comm, mb: Math.round(rss) }); } catch (e) { /* 消えた */ } });
  return r.sort((a, b) => b.mb - a.mb).slice(0, 3);
}
const topText = (t) => t ? t.map(x => x.name + '(' + x.pid + ') ' + x.mb + 'MB').join('／') : '（取得できず）';
// ---------- 観察記録の拡張（監査 REQ-20261223-002・拓也決定 2026-12-23。読み取りのみ。合否判定・閾値・守りの動作は不変） ----------
//  風船サイズ（/proc/vmstat の nr_balloon_pages）／スワップの出入り（pswpin・pswpout の累積カウンタ）／メモリ圧迫 PSI（/proc/pressure/memory の some・full avg10）を1秒間隔で記録する。読み取りに失敗した項目は欠損として扱い、記録の失敗で本処理を止めない。
function vmstatVals() {
  const out = { balloon: null, swIn: null, swOut: null };
  try {
    const t = fs.readFileSync('/proc/vmstat', 'utf8');
    const g = (k) => { const m = new RegExp('^' + k + '\\s+(\\d+)', 'm').exec(t); return m ? Number(m[1]) : null; };
    out.balloon = g('nr_balloon_pages'); out.swIn = g('pswpin'); out.swOut = g('pswpout');
  } catch (e) { /* 欠損として扱う */ }
  return out;
}
function psiMem() {
  const out = { some: null, full: null };
  try {
    const t = fs.readFileSync('/proc/pressure/memory', 'utf8');
    const g = (k) => { const m = new RegExp('^' + k + '\\s+avg10=([0-9.]+)', 'm').exec(t); return m ? Number(m[1]) : null; };
    out.some = g('some'); out.full = g('full');
  } catch (e) { /* 欠損として扱う */ }
  return out;
}
function obsTick() {
  try {
    const v = vmstatVals(), p = psiMem();
    if (v.balloon !== null) { if (mon.bStart === null) mon.bStart = v.balloon; if (mon.bMin === null || v.balloon < mon.bMin) mon.bMin = v.balloon; if (mon.bMax === null || v.balloon > mon.bMax) mon.bMax = v.balloon; mon.bEnd = v.balloon; }
    if (v.swIn !== null) { if (mon.swIn0 === null) mon.swIn0 = v.swIn; mon.swIn = v.swIn; }
    if (v.swOut !== null) { if (mon.swOut0 === null) mon.swOut0 = v.swOut; mon.swOut = v.swOut; }
    if (p.some !== null && (mon.psiSome === null || p.some > mon.psiSome)) mon.psiSome = p.some;
    if (p.full !== null && (mon.psiFull === null || p.full > mon.psiFull)) mon.psiFull = p.full;
  } catch (e) { /* 記録は補助 */ }
}
function monTick() {
  if (mon.aborted) return;
  obsTick();
  const m = memAvailMB(); if (m === null) return;
  const sec = Math.round((Date.now() - mon.t0) / 1000);
  mon.samples++; if (mon.start === null) mon.start = m; mon.end = m;
  const cs = mon.chunks[mon.chunk] = mon.chunks[mon.chunk] || { start: m, min: m, peakPss: 0 };
  if (m < cs.min) cs.min = m;
  if (mon.min === null || m < mon.min) { mon.min = m; mon.minAtSec = sec; mon.minChunk = mon.chunk; mon.minTop = topProcs(); }
  if (browserUp) {
    const pss = pssMB(process.pid) + descendants().reduce((a, p) => a + pssMB(p.pid), 0);
    if (pss > cs.peakPss) cs.peakPss = pss;
    oomSweep();   // 後から生まれる renderer 等にも効かせる
    if (m < ABORT_MB) abortRun(m, sec);
  }
}
function startMonitor() {
  mon.t0 = Date.now(); mon.startTop = topProcs();
  monTick(); mon.timer = setInterval(monTick, MON_INTERVAL_MS);
  console.log('メモリ監視 開始: ' + MON_INTERVAL_MS / 1000 + '秒間隔で記録、ブラウザ起動中に MemAvailable が ' + ABORT_MB + 'MB 未満になったら後始末して終了コード' + EXIT_NOT_RUN);
}
function printMemSummary() {
  if (mon.timer) { clearInterval(mon.timer); mon.timer = null; }
  if (mon.start === null) return;
  monTick(); mon.endTop = topProcs();
  console.log('\n--- メモリ記録（MemAvailable, 1秒間隔, ' + mon.samples + '点）---');
  console.log('開始時 ' + mon.start + 'MB／最低値 ' + mon.min + 'MB（開始から ' + mon.minAtSec + '秒後, チャンク' + mon.minChunk + '）／終了時 ' + mon.end + 'MB');
  Object.keys(mon.chunks).forEach(k => { const c = mon.chunks[k]; console.log('  チャンク' + k + ': 開始 ' + c.start + 'MB → 最低 ' + c.min + 'MB（落ち込み ' + (c.start - c.min) + 'MB）、ゲート全体PSSのピーク ' + Math.round(c.peakPss) + 'MB'); });
  Object.keys(mon.oom).forEach(k => { const o = mon.oom[k]; console.log('  oom_score_adj チャンク' + k + ': 起動直後 ' + (o.launch ? oomText(o.launch) : '未測定') + '／閉じる直前 ' + (o.close ? oomText(o.close) : '未測定')); });
  console.log('メモリ使用量上位3(RSS) 開始時: ' + topText(mon.startTop));
  console.log('  最低値の時点: ' + topText(mon.minTop));
  console.log('  終了時: ' + topText(mon.endTop));
  console.log('メモリ監視の発動: ' + (mon.aborted ? 'あり（' + mon.aborted + '）' : 'なし（最低値 ' + mon.min + 'MB ≥ ' + ABORT_MB + 'MB）'));
  if (mon.bStart !== null) console.log('風船(balloon) nr_balloon_pages: 開始 ' + mon.bStart + '（' + Math.round(mon.bStart * 4 / 1024) + 'MB）／最小 ' + mon.bMin + '（' + Math.round(mon.bMin * 4 / 1024) + 'MB）／最大 ' + mon.bMax + '（' + Math.round(mon.bMax * 4 / 1024) + 'MB）／終了 ' + mon.bEnd + '（' + Math.round(mon.bEnd * 4 / 1024) + 'MB）');
  else console.log('風船(balloon): 取得できず');
  if (mon.swIn0 !== null && mon.swIn !== null) console.log('スワップ出入り（実行中の増分）: swap-in ' + (mon.swIn - mon.swIn0) + 'ページ／swap-out ' + (mon.swOut - mon.swOut0) + 'ページ');
  else console.log('スワップ出入り: 取得できず');
  if (mon.psiSome !== null) console.log('メモリ圧迫 PSI avg10 の最大: some ' + mon.psiSome + '／full ' + mon.psiFull);
  else console.log('メモリ圧迫 PSI: 取得できず');
}
// 同期だけで完結させる（await を挟むと main が先へ進んで合格扱いになりうるため）
function abortRun(m, sec) {
  browserUp = false; if (mon.timer) { clearInterval(mon.timer); mon.timer = null; }   // 再入防止（要約の再計測から二重発動しない）
  mon.aborted = 'MemAvailable=' + m + 'MB < ' + ABORT_MB + 'MB を ' + sec + '秒時点で検出';
  const ds = descendants(), profiles = new Set();
  ds.forEach(p => { try { fs.readFileSync('/proc/' + p.pid + '/cmdline', 'utf8').split('\0').forEach(a => { const mm = /^--user-data-dir=(.+)$/.exec(a); if (mm) profiles.add(mm[1]); }); } catch (e) { /* 消えた */ } });
  ds.forEach(p => { try { process.kill(p.pid, 'SIGKILL'); } catch (e) { /* 既に終了 */ } });
  profiles.forEach(d => { if (d.startsWith(os.tmpdir()) && /playwright/.test(path.basename(d))) { try { fs.rmSync(d, { recursive: true, force: true }); } catch (e) { /* 残っても害なし */ } } });
  console.log('\n【メモリ監視が発動】' + mon.aborted + '。Chromium（子孫 ' + ds.length + ' プロセス）を強制終了し、一時プロフィール ' + profiles.size + ' 件を削除しました。');
  notRun('実行中にメモリが危険域（' + ABORT_MB + 'MB未満）になったため中断しました。検証は途中で終わっており、合格でも不合格でもありません。');
}

// ロック: 'PID 起動時刻(/proc/<pid>/stat の22番目)' を書く。持ち主が死んでいる（または PID 再利用）なら奪取する
const procStart = (pid) => { try { const s = fs.readFileSync('/proc/' + pid + '/stat', 'utf8'); return s.slice(s.lastIndexOf(')') + 2).split(' ')[19]; } catch (e) { return null; } };
const lockOwnerAlive = (txt) => {
  const [pid, st] = String(txt).trim().split(/\s+/);
  if (!/^\d+$/.test(pid || '')) return false;
  const cur = procStart(pid);
  if (cur === null) return false;                 // そのPIDは存在しない
  return !st || st === cur;                        // 起動時刻が違えばPID再利用＝別プロセス
};
let lockHeld = false;
function releaseLock() {
  if (!lockHeld) return; lockHeld = false;
  try { if (fs.readFileSync(LOCK_FILE, 'utf8').trim().split(/\s+/)[0] === String(process.pid)) fs.unlinkSync(LOCK_FILE); } catch (e) { /* 既に無い */ }
}
async function acquireLock() {
  const t0 = Date.now(); let announced = false;
  for (;;) {
    try {
      const fd = fs.openSync(LOCK_FILE, 'wx');
      fs.writeSync(fd, process.pid + ' ' + (procStart(process.pid) || '') + '\n'); fs.closeSync(fd);
      lockHeld = true;
      process.on('exit', releaseLock);
      ['SIGINT', 'SIGTERM', 'SIGHUP'].forEach(sg => process.on(sg, () => { releaseLock(); process.exit(130); }));
      if (announced) console.log('ロック取得: ' + Math.round((Date.now() - t0) / 1000) + '秒待ちました（' + LOCK_FILE + '）');
      return;
    } catch (e) {
      if (e.code !== 'EEXIST') throw e;
    }
    let txt = null; try { txt = fs.readFileSync(LOCK_FILE, 'utf8'); } catch (e) { continue; }   // 読む直前に消えた→取り直し
    if (!lockOwnerAlive(txt)) {
      // 奪取: 読み直して同じ内容のときだけ消す（他の奪取者が作り直した新しいロックを消さないため）
      try { if (fs.readFileSync(LOCK_FILE, 'utf8') === txt) { fs.unlinkSync(LOCK_FILE); console.log('古いロックを奪取しました（持ち主 ' + txt.trim() + ' は存在しません）'); } } catch (e) { /* 競合は次の周回で */ }
      continue;
    }
    const waited = Math.round((Date.now() - t0) / 1000);
    if (!announced) { announced = true; console.log('別のゲートが実行中（ロック持ち主 ' + txt.trim().split(/\s+/)[0] + '）。終わるまで待ちます（最大' + LOCK_WAIT_SEC + '秒）'); }
    if (waited >= LOCK_WAIT_SEC) notRun('ロック待ちタイムアウト: ' + waited + '秒待っても別のゲート（PID ' + txt.trim().split(/\s+/)[0] + '）が終わりませんでした。');
    await sleep(LOCK_POLL_SEC * 1000);
  }
}

// ---------- 見本セーブ ----------
// migTotsu（2026-12-15 レベル＆凸への移行。かぶりボーナス bonus を 0 に戻す）は FLAGS_ALL に入れない＝既存フィクスチャは「凸移行前のセーブ」として読み込まれる
const FLAGS_ALL = { mig999: true, mig2000: true, mig5000: true, urPromoRefund: 'done', urPromoRefund2: 'done', urPromoRefund3: 'done' };
const own = (count, star, extra) => Object.assign({ count: count, bonus: 0, lv: 1, exp: 0 }, star ? { star: star } : {}, extra || {});
// 黄龍以外の SEC 11種（index.html の KOURYU_OTHERS と同じ並び。ここは「見本の中身」でありロジックの複製ではない）
const SEC11 = ['dragon', 'phoenix', 'griffin', 'cerberus', 'kirin', 'jormungandr', 'hydra', 'fenrir', 'kraken', 'chimera', 'pegasus'];

// DINOS から取った「レア度ごとの種ID」（報酬の黄龍・バハムート等は含まない）。見本の中身を作るためだけ。ロジックの複製ではない
const RAR = (() => {
  const html = fs.readFileSync(INDEX_PATH, 'utf8'), r = { N: [], R: [], SR: [], SSR: [], UR: [], SEC: [] };
  const re = /^\s*\{ id: '([\w-]+)',\s*name: '[^']*',\s*rarity:\s*'(N|R|SR|SSR|UR|SEC)'/gm; let m;
  while ((m = re.exec(html))) r[m[2]].push(m[1]);
  return r;
})();

const MONDAY = (() => { const n = new Date(), m = new Date(n.getFullYear(), n.getMonth(), n.getDate() - ((n.getDay() + 6) % 7)); const p2 = x => String(x).padStart(2, '0'); return m.getFullYear() + '-' + p2(m.getMonth() + 1) + '-' + p2(m.getDate()); })();   // 今週の月曜（ウィークリーの週キー）
const FIXTURES = [
  {
    name: '1. 旧セーブ（移行フラグなし・星つき格上げ種あり）',
    save: {
      coins: 1234,
      owned: {
        dsungaripterus: own(1, 4),   // N→SSR 格上げ（urPromoRefund3）：星4→1、カケラ 10+20+40=70
        spino: own(1, 3),            // UR化第1弾（urPromoRefund）：星3→0、カケラ 5+10+20=35
        carno: own(1, 2),            // 格上げ第2弾（urPromoRefund2）：星2→0（UR）、カケラ 5+10=15
        nodo: own(1, 3),             // 格上げ第2弾：SR（星の上限2）星3→2、カケラ 20
        giga: own(3, 0),             // 星なし。かぶり3
        tyranno: own(2, 0),
      },
    },
    expect: {
      stars: { dsungaripterus: 1, spino: 0, carno: 0, nodo: 2 },
      shards: 140,                   // 70+35+15+20
      coinsMin: 1234,
    },
  },
  {
    name: '2. 一部だけ移行済み（urPromoRefund=done／2・3は未実施）',
    save: Object.assign({}, FLAGS_ALL, {
      urPromoRefund2: undefined, urPromoRefund3: undefined,   // 未実施（JSON化で消える）
      coins: 777,
      starShards: 7,
      owned: {
        dsungaripterus: own(1, 4),   // 未実施の3 → 返却70
        spino: own(1, 3),            // urPromoRefund は done → カケラは返さない（星は上限で0へ）
        nodo: own(1, 3),             // 未実施の2 → 返却20（SRの星上限2）
        giga: own(2, 0),
      },
    }),
    expect: {
      stars: { dsungaripterus: 1, spino: 0, nodo: 2 },
      shards: 97,                    // 7 + 70 + 20（spino の35は返らない）
      coinsMin: 777,
    },
  },
  {
    name: '3a. 新規（セーブなし）',
    save: null,
    expect: { shards: 0, ownedCount: 0, coinsMin: 0 },
  },
  {
    name: '3b. 新規相当（ほぼ空・移行フラグ全部済み）',
    save: Object.assign({}, FLAGS_ALL, { coins: 5000, owned: {} }),
    expect: { shards: 0, ownedCount: 0, coinsMin: 5000 },
  },
  // ---- 2026-12-16 第A期：コンプ報酬の条件付け替え（バハムート＝N／テュフォン＝SSR／黄龍＝UR 全種。種の一覧は index.html の DINOS から読む） ----
  {
    name: '4a. 黄龍：UR 1種欠け（SEC11種はそろい）・黄龍なし → 加入しない',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: { dragon: own(1, 0), giga: own(1, 0) }, registered: SEC11.concat(RAR.UR.slice(1)) }),
    expect: { kouryu: false, shards: 0, coinsMin: 4000 },
  },
  {
    name: '4b. 黄龍：UR 全種登録・黄龍なし → 起動時に遡及で特別加入（凸+10・色違いなし）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: { giga: own(1, 0) }, registered: RAR.UR.slice() }),
    expect: { kouryu: true, shards: 0, coinsMin: 4000, count: { kouryu: 11 }, noShiny: ['kouryu'] },
  },
  {
    name: '4c. 黄龍：すでに加入済み（SEC11種のみ登録＝旧条件）→ 黄龍を失わない',
    save: Object.assign({}, FLAGS_ALL, {
      coins: 4000,
      owned: { kouryu: own(1, 0), dragon: own(1, 0) },
      registered: SEC11.concat(['kouryu']),
    }),
    expect: { kouryu: true, shards: 0, coinsMin: 4000 },
  },
  {
    name: '4d. 黄龍：旧条件（SEC11種だけ登録・UR は未登録）→ 加入しない',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: { dragon: own(1, 0) }, registered: SEC11.slice() }),
    expect: { kouryu: false, shards: 0, coinsMin: 4000 },
  },
  {
    name: '4e. バハムート：N 全種登録 → 遡及で加入（凸+10・色違いなし）。R 以上は未登録',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: { teleocrater: own(1, 0) }, registered: RAR.N.slice() }),
    expect: { has: { bahamut: true, typhon: false, kouryu: false, soseiryu: false }, count: { bahamut: 11 }, noShiny: ['bahamut'], shards: 0, coinsMin: 4000 },
  },
  {
    name: '4f. バハムート：N 1種欠け（R・SR・SSR は全種登録＝旧条件の一部）→ 加入しない',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: {}, registered: RAR.N.slice(1).concat(RAR.R, RAR.SR, RAR.SSR) }),
    expect: { has: { bahamut: false }, shards: 0, coinsMin: 4000 },
  },
  {
    name: '4g. テュフォン：SSR 全種登録 → 遡及で加入（凸+10・色違いなし）。UR は未登録',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: {}, registered: RAR.SSR.slice() }),
    expect: { has: { typhon: true, bahamut: false, kouryu: false }, count: { typhon: 11 }, noShiny: ['typhon'], shards: 0, coinsMin: 4000 },
  },
  {
    name: '4h. テュフォン：SSR 1種欠け → 加入しない。UR 全種登録でも テュフォンは来ない（黄龍は来る）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: {}, registered: RAR.SSR.slice(1).concat(RAR.UR) }),
    expect: { has: { typhon: false, kouryu: true }, shards: 0, coinsMin: 4000 },
  },
  {
    name: '4i. 旧条件で入手済みのバハムート・テュフォンは取り上げない（登録なしでも所持が残る）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: { bahamut: own(3, 0, { lv: 5 }), typhon: own(2, 0, { lv: 4 }) }, registered: ['bahamut', 'typhon'] }),
    expect: { has: { bahamut: true, typhon: true }, count: { bahamut: 11, typhon: 11 }, lv: { bahamut: 13, typhon: 13 }, shards: 0, coinsMin: 4000 },
  },
  // ---- 2026-12-16 第B期：新規コンプ報酬3体（ファフニール＝R／アジ・ダハーカ＝SR／黙示録の龍＝通常SEC11種。黄龍・報酬SECは条件に入れない） ----
  {
    name: '6a. ファフニール：R 全種登録 → 遡及で加入（凸+10・色違いなし）。SR 以上は未登録',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: { yi: own(1, 0) }, registered: RAR.R.slice() }),
    expect: { has: { fafnir: true, azidahaka: false, bahamut: false, typhon: false, revelation: false }, count: { fafnir: 11 }, noShiny: ['fafnir'], shards: 0, coinsMin: 4000 },
  },
  {
    name: '6b. ファフニール：R 1種欠け（N・SR・SSR・UR は全種登録）→ 加入しない',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: {}, registered: RAR.R.slice(1).concat(RAR.SR.slice(1)) }),
    expect: { has: { fafnir: false, azidahaka: false }, shards: 0, coinsMin: 4000 },
  },
  {
    name: '6c. アジ・ダハーカ：SR 全種登録 → 遡及で加入（凸+10・色違いなし）。R は未登録',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: {}, registered: RAR.SR.slice() }),
    expect: { has: { azidahaka: true, fafnir: false, typhon: false }, count: { azidahaka: 11 }, noShiny: ['azidahaka'], shards: 0, coinsMin: 4000 },
  },
  {
    name: '6d. アジ・ダハーカ：SR 1種欠け（R は全種登録）→ アジは加入しない（ファフニールは来る）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: {}, registered: RAR.SR.slice(1).concat(RAR.R) }),
    expect: { has: { azidahaka: false, fafnir: true }, shards: 0, coinsMin: 4000 },
  },
  {
    name: '6e. 黙示録の龍：通常SEC11種を登録（黄龍・報酬SECは未登録）→ 遡及で加入（凸+10・色違いなし）。黄龍・創世龍は来ない',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: { dragon: own(1, 0) }, registered: SEC11.slice() }),
    expect: { has: { revelation: true, kouryu: false, soseiryu: false, fafnir: false }, count: { revelation: 11 }, noShiny: ['revelation'], shards: 0, coinsMin: 4000 },
  },
  {
    name: '6f. 黙示録の龍：通常SEC 1種欠け（黄龍・ファフニール・アジ・バハムートの報酬SEC＋R/SR は登録）→ 加入しない',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: {}, registered: SEC11.slice(1).concat(['kouryu', 'bahamut', 'typhon', 'fafnir', 'azidahaka']) }),
    expect: { has: { revelation: false }, shards: 0, coinsMin: 4000 },
  },
  {
    name: '6g. 基礎ロスター全1241種（黄龍は入手前なので未登録の1240種＋UR全種で黄龍が先に加入）を登録 → 報酬6体＋黄龍が全部加入（凸+10・色違いなし）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: {}, registered: [].concat(RAR.N, RAR.R, RAR.SR, RAR.SSR, RAR.UR, RAR.SEC.filter(id => !['kouryu', 'bahamut', 'fafnir', 'azidahaka', 'typhon', 'revelation', 'soseiryu'].includes(id))) }),
    expect: { has: { bahamut: true, fafnir: true, azidahaka: true, typhon: true, kouryu: true, revelation: true, soseiryu: true }, count: { fafnir: 11, azidahaka: 11, revelation: 11, soseiryu: 11 }, noShiny: ['fafnir', 'azidahaka', 'revelation', 'soseiryu'], shards: 0, coinsMin: 4000 },
  },
  {
    name: '6h. 既に所持のファフニール（Lv5・凸3）は取り上げず二重付与もしない（凸10へ引き上げ・Lv+7 → Lv12）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: { fafnir: own(4, 0, { lv: 5 }) }, registered: RAR.R.concat(['fafnir']) }),
    expect: { has: { fafnir: true }, count: { fafnir: 11 }, lv: { fafnir: 12 }, shards: 0, coinsMin: 4000 },
  },
  // ---- 2026-12-15 レベル＆凸への移行（かぶりボーナス bonus を 0 に戻す。lv と count はそのまま。凸 = count-1 は自動） ----
  {
    name: '5a. 凸移行：bonus が 0 に戻る（lv・count・exp はそのまま）',
    save: Object.assign({}, FLAGS_ALL, {
      coins: 3000,
      owned: {
        giga: own(7, 0, { bonus: 150, lv: 15, exp: 40 }),
        tyranno: own(3, 0, { bonus: 60, lv: 12, exp: 30 }),
        nodo: own(13, 0, { bonus: 150, lv: 19 }),
        draconyx: own(1, 0, { bonus: 0, lv: 1 }),
      },
    }),
    expect: { coinsMin: 3000, bonus0: true, lv: { giga: 15, tyranno: 12, nodo: 19, draconyx: 1 }, count: { giga: 7, tyranno: 3, nodo: 13, draconyx: 1 }, migTotsu: true },
  },
  {
    name: '5b. 凸移行：最古のセーブ（mig999 なし・旧スケールの bonus）でも bonus は 0',
    save: { coins: 500, owned: { giga: { count: 4, bonus: 7, lv: 9, exp: 10 }, tyranno: { count: 2, bonus: 10, lv: 5, exp: 0 } } },
    expect: { coinsMin: 500, bonus0: true, lv: { giga: 9, tyranno: 5 }, count: { giga: 4, tyranno: 2 }, migTotsu: true },
  },
  {
    name: '5c. 凸移行：レベルは「20＋凸」を超えない（上限で切る）。凸の範囲内は変えない',
    save: Object.assign({}, FLAGS_ALL, {
      coins: 100,
      owned: {
        giga: own(1, 0, { lv: 25 }),        // 凸0 → 上限20
        tyranno: own(4, 0, { lv: 30 }),     // 凸3 → 上限23
        nodo: own(12, 0, { lv: 30 }),       // 凸10（11回目以降のかぶり含む）→ 上限30
        draconyx: own(6, 0, { lv: 20 }),    // 凸5・Lv20 → そのまま
      },
    }),
    expect: { coinsMin: 100, bonus0: true, lv: { giga: 20, tyranno: 23, nodo: 30, draconyx: 20 }, count: { giga: 1, tyranno: 4, nodo: 12, draconyx: 6 }, migTotsu: true },
  },
  {
    name: '5d. 黄龍の凸連動：他のSEC11種の凸の最小値＝1（count 2）。2026-12-16 凸+10スタート化：count 1・Lv5 の旧黄龍は凸10（count 11）へ引き上げ＋Lv+10 → Lv15',
    save: Object.assign({}, FLAGS_ALL, {
      coins: 4000,
      owned: Object.assign({ kouryu: own(1, 0, { lv: 5 }) },
        SEC11.reduce((o, id, i) => { o[id] = own(i === 0 ? 2 : 4, 0, { lv: 7 }); return o; }, {})),   // dragon だけ count 2（凸1）、ほかは凸3 → 最小 1
      registered: SEC11.concat(['kouryu']),
    }),
    expect: { coinsMin: 4000, bonus0: true, kouryu: true, count: { kouryu: 11, dragon: 2 }, lv: { kouryu: 15 }, migTotsu: true },
  },
  {
    name: '5e. 黄龍の凸連動：SEC 1種でも未所持でも黄龍は凸+10スタート（count 11・Lv5→15）',
    save: Object.assign({}, FLAGS_ALL, {
      coins: 4000,
      owned: Object.assign({ kouryu: own(1, 0, { lv: 5 }) },
        SEC11.slice(0, 10).reduce((o, id) => { o[id] = own(5, 0, { lv: 7 }); return o; }, {})),   // pegasus だけ未所持
      registered: SEC11.concat(['kouryu']),
    }),
    expect: { coinsMin: 4000, bonus0: true, kouryu: true, count: { kouryu: 11 }, lv: { kouryu: 15 }, migTotsu: true },
  },
  {
    name: '5f. 黄龍の色違いなし（2026-12-16）：旧セーブの色違い黄龍は通常色へ。凸+10スタート化は1回だけ（Lv5→15）',
    save: Object.assign({}, FLAGS_ALL, {
      coins: 4000,
      owned: Object.assign({ kouryu: own(1, 0, { lv: 5, shiny: true }) }, { dragon: own(1, 0, { lv: 7, shiny: true }) }),
      registered: SEC11.concat(['kouryu']),
    }),
    expect: { coinsMin: 4000, bonus0: true, kouryu: true, count: { kouryu: 11, dragon: 1 }, lv: { kouryu: 15, dragon: 7 }, noShiny: ['kouryu'], shiny: ['dragon'], migTotsu: true },
  },
  {
    name: '5g. 黄龍がすでに凸3（count 4・Lv9）でも 凸10（count 11）へ引き上げ・Lv+7 → Lv16',
    save: Object.assign({}, FLAGS_ALL, {
      coins: 4000,
      owned: Object.assign({ kouryu: own(4, 0, { lv: 9 }) }, SEC11.reduce((o, id) => { o[id] = own(4, 0, { lv: 7 }); return o; }, {})),
      registered: SEC11.concat(['kouryu']),
    }),
    expect: { coinsMin: 4000, bonus0: true, kouryu: true, count: { kouryu: 11 }, lv: { kouryu: 16 }, migTotsu: true },
  },
  {
    name: '7a. 報酬7体の凸+10化（2026-12-16）：旧セーブで count 1／count 2（凸1）／count 5 の報酬個体 → 全員 count 11（凸10）・不足ぶんだけレベル加算・lv は上限30以内。色違いは外れる。かぶり数は減らない',
    save: Object.assign({}, FLAGS_ALL, {
      coins: 4000,
      owned: {
        bahamut: own(2, 0, { lv: 6 }), fafnir: own(1, 0, { lv: 3 }), azidahaka: own(5, 0, { lv: 12 }), typhon: own(2, 0, { lv: 2 }),
        revelation: own(11, 0, { lv: 30 }), soseiryu: own(2, 0, { lv: 20 }), kouryu: own(2, 0, { lv: 2 }), giga: own(1, 0, { lv: 4 }),
      },
      registered: ['bahamut', 'fafnir', 'azidahaka', 'typhon', 'revelation', 'soseiryu', 'kouryu', 'giga'],
    }),
    expect: { coinsMin: 4000, kouryu: true,
      count: { bahamut: 11, fafnir: 11, azidahaka: 11, typhon: 11, revelation: 11, soseiryu: 11, kouryu: 11, giga: 1 },
      lv: { bahamut: 15, fafnir: 13, azidahaka: 18, typhon: 11, revelation: 30, soseiryu: 29, kouryu: 11, giga: 4 }, noShiny: ['bahamut', 'fafnir', 'azidahaka', 'typhon', 'revelation', 'soseiryu', 'kouryu'] },
  },
  // ---- 2026-12-22 がったい機能の撤去：がったい履歴のある旧セーブ相当（回数カウンタ等の未知キー）でも落ちない・コインと所持恐竜は保持 ----
  {
    name: '11a. がったい撤去：旧セーブに がったい関連の未知項目（fuseCount／fusions／fuseLog／fuseSel／stats.fuse）と、がったい由来の個体・おもいで（tour）を含む → 壊れず読める・コインと所持は保持',
    save: Object.assign({}, FLAGS_ALL, {
      coins: 4321,
      fuseCount: 12, fusions: 3, fuseLog: [{ a: 'giga', b: 'tyranno', r: 'spino' }], fuseSel: ['giga', null], fuseMsgHTML: 'x',
      stats: { fuse: 5, fuses: 5, gattai: 5 },
      owned: { spino: own(2, 0, { lv: 7 }), giga: own(1, 0, { lv: 3 }), tyranno: own(1, 0, { lv: 4 }) },
      registered: ['spino', 'giga', 'tyranno'],
      memories: { spino: { tour: true } },
    }),
    expect: { coinsMin: 4321, has: { spino: true, giga: true, tyranno: true }, count: { spino: 2, giga: 1, tyranno: 1 }, lv: { spino: 7, giga: 3, tyranno: 4 } },
  },
  // ---- 2026-12-22 進化機能の撤去：進化済み個体（進化元は所持から外れ登録のみ・進化先を所持）と進化関連の未知項目を含む旧セーブでも落ちない・コインと所持は保持 ----
  {
    name: '11b. 進化撤去：進化済みの旧セーブ（allo→tyranno・compso→velo。元の種は登録のみで未所持／進化先はパーティー・お気に入り・たいかい優勝のおもいで・戦績あり）と進化関連の未知項目（evolveCount／evolutions／evoLog／stats.evolve）→ 壊れず読める・コインと所持は保持',
    save: Object.assign({}, FLAGS_ALL, {
      coins: 5678,
      evolveCount: 4, evolutions: 2, evoLog: [{ from: 'allo', to: 'tyranno' }, { from: 'compso', to: 'velo' }], evoSel: 'allo',
      stats: { evolve: 2, evolutions: 2 },
      owned: { tyranno: own(1, 0, { lv: 10 }), velo: own(1, 0, { lv: 10 }), spino: own(3, 0, { lv: 9 }) },
      registered: ['compso', 'allo', 'tyranno', 'velo', 'spino'],
      party: ['tyranno', 'velo', 'spino'], favorites: ['tyranno'],
      memories: { tyranno: { tour: true } },
    }),
    expect: { coinsMin: 5678, has: { tyranno: true, velo: true, spino: true, allo: false, compso: false }, count: { tyranno: 1, velo: 1, spino: 3 }, lv: { tyranno: 10, velo: 10, spino: 9 } },
  },
  // ---- 2026-12-19 特別シークレット3体（SPECIAL_SEC_IDS）追加・第A段 ----
  {
    name: '8a. 特別SEC3体を所持（behemoth count 11・Lv21／surtr count 1・Lv1／yog count 1・Lv1）→ 壊れず読める・凸フロア対象外（count・Lv そのまま）・色違いなし・図鑑登録される',
    save: Object.assign({}, FLAGS_ALL, {
      coins: 4000,
      owned: { behemoth: own(11, 0, { lv: 21 }), surtr: own(1, 0, { lv: 1, shiny: true }), yog: own(1, 0, { lv: 1 }) },
      registered: ['behemoth', 'surtr', 'yog'],
    }),
    expect: { coinsMin: 4000, has: { behemoth: true, surtr: true, yog: true, soseiryu: false }, count: { behemoth: 11, surtr: 1, yog: 1 }, lv: { behemoth: 21, surtr: 1, yog: 1 }, noShiny: ['behemoth', 'surtr', 'yog'], shards: 0 },
  },
  {
    name: '8b. 既存セーブ（特別SEC3体なし）で基礎1241種を全登録 → 創世龍が従来どおり加入（compSecProgress の総数が 1241 のまま＝3体を数えていない）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: {}, registered: [].concat(RAR.N, RAR.R, RAR.SR, RAR.SSR, RAR.UR, RAR.SEC.filter(id => !['kouryu', 'bahamut', 'fafnir', 'azidahaka', 'typhon', 'revelation', 'soseiryu', 'behemoth', 'surtr', 'yog'].includes(id))) }),
    expect: { has: { soseiryu: true, behemoth: false, surtr: false, yog: false }, count: { soseiryu: 11 }, noShiny: ['soseiryu'], shards: 0, coinsMin: 4000 },
  },
  {
    name: '8c. 基礎1241種のうちN1種だけ欠け・特別SEC3体は所持 → 創世龍は加入しない（3体で穴埋めされない）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: { behemoth: own(11, 0, { lv: 21 }), surtr: own(1), yog: own(1) }, registered: [].concat(RAR.N.slice(1), RAR.R, RAR.SR, RAR.SSR, RAR.UR, RAR.SEC.filter(id => !['kouryu', 'bahamut', 'fafnir', 'azidahaka', 'typhon', 'revelation', 'soseiryu'].includes(id))) }),
    expect: { has: { soseiryu: false, behemoth: true }, count: { behemoth: 11 }, shards: 0, coinsMin: 4000 },
  },
  // ---- 2026-12-19 第B段：チャレンジ初回クリアフラグ（state.challenge = { r1, r2 }） ----
  {
    name: '9a. フラグ欠損の旧セーブ（challenge なし）→ 壊れず読める・r1／r2 とも未クリア（false）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, owned: { giga: own(1) }, registered: ['giga'] }),
    expect: { coinsMin: 4000, has: { giga: true, behemoth: false, surtr: false }, challenge: { r1: false, r2: false }, shards: 0 },
  },
  {
    name: '9b. クリア済みフラグ（r1: true）＋ベヒーモス所持 → 保持される・r2 は未クリアのまま・再読み込みで変化なし',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, challenge: { r1: true, r2: false }, owned: { behemoth: own(11, 0, { lv: 21 }) }, registered: ['behemoth'] }),
    expect: { coinsMin: 4000, has: { behemoth: true, surtr: false }, count: { behemoth: 11 }, lv: { behemoth: 21 }, challenge: { r1: true, r2: false }, shards: 0 },
  },
  {
    name: '9c. 不正なフラグ値（r1: "yes"／r2: 1）→ 未クリア（false）扱い（true だけが有効）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, challenge: { r1: 'yes', r2: 1 }, roadBest: -3, owned: { giga: own(1) }, registered: ['giga'] }),   // roadBest（2027-01-01）：負の数は 0
    expect: { coinsMin: 4000, challenge: { r1: false, r2: false }, shards: 0, roadBest: 0 },
  },
  {
    name: '9d. challenge が配列・文字列など不正な型 → 壊れず未クリア（false／false）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, challenge: [true, true], roadBest: '7', owned: { giga: own(1) }, registered: ['giga'] }),   // roadBest（2027-01-01）：文字列は 0
    expect: { coinsMin: 4000, challenge: { r1: false, r2: false }, shards: 0, roadBest: 0 },
  },
  // ---- 2026-12-19 チャンピオン制：階級にマスターを挿入（旧 rank 5＝チャンピオン → 新 rank 6）。rankScheme=2 を1回だけ書く ----
  {
    name: '10a. 旧形式 rank 5（チャンピオン）→ 新 rank 6 へ移行・トロフィー保持・再読み込みで再シフトしない',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, rank: 5, trophies: 3, owned: { giga: own(1) }, registered: ['giga'] }),
    expect: { coinsMin: 4000, rank: 6, trophies: 3, shards: 0 },
  },
  {
    name: '10b. 旧形式 rank 4（プラチナ）→ そのまま 4・未解放（wcap1 は配られない）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, rank: 4, trophies: 0, owned: { giga: own(1) }, registered: ['giga'] }),
    expect: { coinsMin: 4000, rank: 4, trophies: 0, noWcap1: true, shards: 0 },
  },
  {
    name: '10c. 旧形式 rank 0／1／2／3 → 値不変（0 のまま・3 のまま）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, rank: 3, owned: { giga: own(1) }, registered: ['giga'] }),
    expect: { coinsMin: 4000, rank: 3, noWcap1: true, shards: 0 },
  },
  {
    name: '10d. 移行済み（rankScheme=2）rank 5＝マスター → 5 のまま（6 へ上げない）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, rank: 5, rankScheme: 2, owned: { giga: own(1) }, registered: ['giga'] }),
    expect: { coinsMin: 4000, rank: 5, noWcap1: true, shards: 0 },
  },
  {
    name: '10e. 移行済み rank 6（チャンピオン）→ 6 のまま',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, rank: 6, rankScheme: 2, trophies: 1, roadBest: 12, owned: { giga: own(1) }, registered: ['giga'] }),   // roadBest（2027-01-01）：記録ずみの最高連勝数がそのまま読み書きされる
    expect: { coinsMin: 4000, rank: 6, trophies: 1, shards: 0, roadBest: 12 },
  },
  {
    name: '10f. 旧形式の範囲外 rank 6（不正）→ 0 に戻る',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, rank: 6, owned: { giga: own(1) }, registered: ['giga'] }),
    expect: { coinsMin: 4000, rank: 0, noWcap1: true, shards: 0 },
  },
  {
    name: '10g. 新規（セーブなし）→ rank 0・rankScheme=2（移行は走らない）',
    save: null,
    expect: { rank: 0 },
  },
  {
    name: '10h. 救済条件（チャレンジ r2 クリア済み・rank 1）→ rank は変えない（解放判定は別。wcap1 は配ってよい）',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, rank: 1, challenge: { r1: false, r2: true }, owned: { giga: own(1) }, registered: ['giga'] }),
    expect: { coinsMin: 4000, rank: 1, shards: 0 },
  },
  {
    name: '10i. wcap1 入りの進行中ウィークリー＋未解放 → wcap1 のない組へ作り直す',
    save: Object.assign({}, FLAGS_ALL, { coins: 4000, rank: 2, owned: { giga: own(1) }, registered: ['giga'], weekly: { week: MONDAY, bonusClaimed: false, items: [{ key: 'wcap1', prog: 1, claimed: false }, { key: 'wrace5', prog: 2, claimed: false }, { key: 'wwin3', prog: 0, claimed: false }] } }),
    expect: { coinsMin: 4000, rank: 2, noWcap1: true, shards: 0 },
  },
];

// ---------- 静的サーバー（index.html を無改造で配るだけ） ----------
function startServer() {
  const html = fs.readFileSync(INDEX_PATH);
  const srv = http.createServer((req, res) => {
    if (req.url.split('?')[0] === '/index.html') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(html); }
    else if (req.url.split('?')[0] === '/logo.jpg' && fs.existsSync(path.join(__dirname, 'logo.jpg'))) { res.writeHead(200, { 'Content-Type': 'image/jpeg' }); res.end(fs.readFileSync(path.join(__dirname, 'logo.jpg'))); }
    else if (/^\/sprites\/[\w-]+\.png$/.test(req.url.split('?')[0]) && fs.existsSync(path.join(__dirname, req.url.split('?')[0]))) { res.writeHead(200, { 'Content-Type': 'image/png' }); res.end(fs.readFileSync(path.join(__dirname, req.url.split('?')[0]))); }
    else if (req.url.split('?')[0] === '/favicon.ico') { res.writeHead(204); res.end(); }
    else if (req.url.split('?')[0] === '/blank') { res.writeHead(200, { 'Content-Type': 'text/html' }); res.end('<!doctype html><title>blank</title>'); }
    else { res.writeHead(404); res.end(); }
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}

const snap = (raw) => {
  const d = raw ? JSON.parse(raw) : null;
  if (!d) return null;
  const owned = {};
  Object.keys(d.owned || {}).forEach(id => { owned[id] = { count: d.owned[id].count, shiny: d.owned[id].shiny, star: d.owned[id].star || 0, lv: d.owned[id].lv, bonus: d.owned[id].bonus, exp: d.owned[id].exp }; });
  return { coins: d.coins, shards: d.starShards || 0, owned, registered: d.registered || {}, flags: { r1: d.urPromoRefund, r2: d.urPromoRefund2, r3: d.urPromoRefund3 }, migTotsu: d.migTotsu, challenge: d.challenge, rank: d.rank, rankScheme: d.rankScheme, trophies: d.trophies, roadBest: d.roadBest, weeklyKeys: d.weekly && Array.isArray(d.weekly.items) ? d.weekly.items.map(x => x.key) : null };
};

async function main() {
  const { chromium } = loadPlaywright();
  await acquireLock();
  await waitForMemory('開始前');
  startMonitor();
  try { fs.writeFileSync('/proc/self/oom_score_adj', OOM_ADJ); } catch (e) { /* 設定できなくても検証は続ける（実測は記録に出る） */ }
  const srv = await startServer();
  const base = 'http://127.0.0.1:' + srv.address().port;
  let browser = null;
  let totalFail = 0;
  const failedList = [];   // 不合格の「チャンク・番号・名前」
  const lines = [];
  const out = (s) => { lines.push(s); console.log(s); };
  out('save_migration_test: ' + new Date().toISOString() + '  index.html=' + INDEX_PATH + '  size=' + fs.statSync(INDEX_PATH).size);

  const nChunks = Math.ceil(FIXTURES.length / CHUNK_SIZE);
  for (const [fi, fx] of FIXTURES.entries()) {
    const chunkNo = Math.floor(fi / CHUNK_SIZE) + 1;
    if (fi % CHUNK_SIZE === 0) {   // チャンクの先頭: 前のブラウザを閉じてメモリを解放→空きメモリ確認→起動し直す
      if (browser) { (mon.oom[mon.chunk] = mon.oom[mon.chunk] || {}).close = oomSweep(); browserUp = false; await browser.close(); browser = null; }
      if (fi > 0) await waitForMemory('チャンク' + chunkNo + '前');
      out('\n=== チャンク ' + chunkNo + '/' + nChunks + '（フィクスチャ ' + (fi + 1) + '〜' + Math.min(fi + CHUNK_SIZE, FIXTURES.length) + '）===');
      browser = await chromium.launch({ headless: true, args: CHROMIUM_ARGS });
      mon.chunk = chunkNo; browserUp = true; mon.oom[chunkNo] = { launch: oomSweep() };
      out('oom_score_adj 実測(起動直後): ' + oomText(mon.oom[chunkNo].launch));
    }
    const checks = [];
    const chk = (label, ok, detail) => { checks.push({ label, ok: !!ok, detail }); };
    const errors = [];
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push('console.error: ' + m.text() + ' ' + (m.location().url || '')); });

    // 見本セーブを入れる（同一オリジンの空ページで localStorage に書いてから本体を開く）
    await page.goto(base + '/blank');
    const rawIn = fx.save ? JSON.stringify(fx.save) : null;
    await page.evaluate(([k, v]) => { localStorage.clear(); if (v !== null) localStorage.setItem(k, v); }, [SAVE_KEY, rawIn]);
    const before = snap(rawIn);

    const loadAndRead = async (first) => {
      if (first) await page.goto(base + '/index.html'); else await page.reload();
      await page.waitForFunction(() => document.getElementById('coins') && document.getElementById('coins').textContent.length > 0, null, { timeout: 15000 });
      await page.waitForTimeout(300);
      // 読み込みだけで保存されない場合に備え、通常の saveState を1回走らせる（難易度ボタンのクリック＝ゲーム自身の操作）
      await page.evaluate(() => { const b = document.querySelector('[data-diff]'); if (b) b.click(); });
      await page.waitForTimeout(200);
      return page.evaluate(k => localStorage.getItem(k), SAVE_KEY);
    };

    let a1 = null, a2 = null, a3 = null;
    try {
      const raw1 = await loadAndRead(true); a1 = snap(raw1);
      const raw2 = await loadAndRead(false); a2 = snap(raw2);
      const raw3 = await loadAndRead(false); a3 = snap(raw3);
    } catch (e) { chk('読み込みが最後まで完了する', false, String(e.message).split('\n')[0]); }

    chk('ページのJSエラーが0件', errors.length === 0, errors.slice(0, 3).join(' | '));
    if (a1) {
      const ex = fx.expect;
      if (before) {
        chk('コインが減らない', a1.coins >= before.coins, '前 ' + before.coins + ' → 後 ' + a1.coins);
        const lost = Object.keys(before.owned).filter(id => !a1.owned[id] || a1.owned[id].count < before.owned[id].count);
        chk('所持恐竜が消えない（id・かぶり数）', lost.length === 0, lost.length ? '消えた/減った: ' + lost.join(',') : Object.keys(before.owned).length + '種すべて残存');
      } else {
        chk('コインが数値で0以上', typeof a1.coins === 'number' && a1.coins >= 0, 'coins=' + a1.coins);
      }
      if (ex.coinsMin !== undefined) chk('コイン ≥ ' + ex.coinsMin, a1.coins >= ex.coinsMin, 'coins=' + a1.coins);
      if (ex.challenge !== undefined) chk('チャレンジ初回クリアフラグ = ' + JSON.stringify(ex.challenge), JSON.stringify(a1.challenge) === JSON.stringify(ex.challenge), '実測 ' + JSON.stringify(a1.challenge));
      if (ex.rank !== undefined) chk('階級 rank = ' + ex.rank + '（rankScheme=2 が書かれる）', a1.rank === ex.rank && a1.rankScheme === 2, '実測 rank=' + a1.rank + ' rankScheme=' + a1.rankScheme);
      if (ex.trophies !== undefined) chk('トロフィー = ' + ex.trophies, a1.trophies === ex.trophies, '実測 ' + a1.trophies);
      if (ex.noWcap1) chk('ウィークリーに wcap1 が無い（未解放）', a1.weeklyKeys && a1.weeklyKeys.length === 3 && !a1.weeklyKeys.includes('wcap1'), JSON.stringify(a1.weeklyKeys));
      if (fx.save !== null || ex.rank !== undefined) chk('rank が再読み込みで再シフトしない（冪等）', a1.rank === (a2 && a2.rank) && a1.rank === (a3 && a3.rank), 'rank ' + a1.rank + '→' + (a2 && a2.rank) + '→' + (a3 && a3.rank));
      // ダイナソーロードの最高連勝数（2027-01-01）：0以上の整数・旧セーブ（見本に無い）は 0・個別の期待値・再読み込みで変わらない
      chk('最高連勝数 roadBest が 0以上の整数', Number.isInteger(a1.roadBest) && a1.roadBest >= 0, 'roadBest=' + JSON.stringify(a1.roadBest));
      if (!fx.save || fx.save.roadBest === undefined) chk('旧セーブ（roadBest なし）→ 初期値 0 で読める', a1.roadBest === 0, 'roadBest=' + JSON.stringify(a1.roadBest));
      if (ex.roadBest !== undefined) chk('最高連勝数 roadBest = ' + ex.roadBest, a1.roadBest === ex.roadBest, '実測 ' + JSON.stringify(a1.roadBest));
      chk('roadBest が再読み込み2回で変わらない（読み書き）', a2 && a3 && a1.roadBest === a2.roadBest && a1.roadBest === a3.roadBest, 'roadBest ' + a1.roadBest + '→' + (a2 && a2.roadBest) + '→' + (a3 && a3.roadBest));
      if (ex.shards !== undefined) chk('カケラ = ' + ex.shards, a1.shards === ex.shards, '実測 ' + a1.shards);
      if (ex.ownedCount !== undefined) chk('所持 = ' + ex.ownedCount + '種', Object.keys(a1.owned).length === ex.ownedCount, '実測 ' + Object.keys(a1.owned).length);
      if (ex.stars) Object.keys(ex.stars).forEach(id => chk('星の切り詰め ' + id + ' → 星' + ex.stars[id], a1.owned[id] && a1.owned[id].star === ex.stars[id], '実測 ' + (a1.owned[id] ? a1.owned[id].star : '所持なし')));
      if (ex.kouryu !== undefined) chk('黄龍 ' + (ex.kouryu ? '所持あり' : '加入しない'), !!a1.owned.kouryu === ex.kouryu, '所持=' + !!a1.owned.kouryu);
      if (ex.has) Object.keys(ex.has).forEach(id => chk(id + ' ' + (ex.has[id] ? '所持あり' : '加入しない'), !!a1.owned[id] === ex.has[id], '所持=' + !!a1.owned[id]));
      if (ex.bonus0) chk('かぶりボーナス bonus が全員 0', Object.keys(a1.owned).every(id => a1.owned[id].bonus === 0), JSON.stringify(Object.keys(a1.owned).filter(id => a1.owned[id].bonus !== 0).map(id => id + ':' + a1.owned[id].bonus)));
      if (ex.lv) Object.keys(ex.lv).forEach(id => chk('レベル ' + id + ' = ' + ex.lv[id], a1.owned[id] && a1.owned[id].lv === ex.lv[id], '実測 ' + (a1.owned[id] ? a1.owned[id].lv : '所持なし')));
      if (ex.count) Object.keys(ex.count).forEach(id => chk('所持数 count ' + id + ' = ' + ex.count[id], a1.owned[id] && a1.owned[id].count === ex.count[id], '実測 ' + (a1.owned[id] ? a1.owned[id].count : '所持なし')));
      if (ex.noShiny) chk('色違いなし ' + ex.noShiny.join(','), ex.noShiny.every(id => a1.owned[id] && a1.owned[id].shiny !== true), JSON.stringify(ex.noShiny.map(id => a1.owned[id] && a1.owned[id].shiny)));
      if (ex.shiny) chk('色違いは保持 ' + ex.shiny.join(','), ex.shiny.every(id => a1.owned[id] && a1.owned[id].shiny === true), JSON.stringify(ex.shiny.map(id => a1.owned[id] && a1.owned[id].shiny)));
      if (ex.migTotsu) chk('移行フラグ migTotsu が書かれる', a1.migTotsu === true, 'migTotsu=' + a1.migTotsu);
      if (ex.shards !== undefined && fx.save) chk('移行フラグ done が3つ書かれる', a1.flags.r1 === 'done' && a1.flags.r2 === 'done' && a1.flags.r3 === 'done', JSON.stringify(a1.flags));
      // 移行は1回だけ：再読み込み2回で変化なし
      const same = (x, y) => x && y && x.coins === y.coins && x.shards === y.shards && JSON.stringify(x.owned) === JSON.stringify(y.owned);
      chk('再読み込み1回目で変化なし（コイン・カケラ・星・所持）', same(a1, a2), a2 ? 'コイン ' + a1.coins + '→' + a2.coins + ' カケラ ' + a1.shards + '→' + a2.shards : '読み戻せず');
      chk('再読み込み2回目で変化なし', same(a1, a3), a3 ? 'コイン ' + a1.coins + '→' + a3.coins + ' カケラ ' + a1.shards + '→' + a3.shards : '読み戻せず');
    } else {
      chk('localStorage にセーブが書き戻される', false, '読み戻せず');
    }

    const failed = checks.filter(c => !c.ok);
    if (failed.length) { totalFail++; failedList.push('チャンク' + chunkNo + ' #' + (fi + 1) + ' ' + fx.name); }
    out('\n[' + (failed.length ? 'FAIL' : 'PASS') + '] ' + fx.name + '  (' + (checks.length - failed.length) + '/' + checks.length + ')');
    checks.forEach(c => out('   ' + (c.ok ? 'ok  ' : 'NG  ') + c.label + (c.detail ? '  — ' + c.detail : '')));
    await ctx.close();
  }

  if (failedList.length) { out('\n不合格の内訳:'); failedList.forEach(f => out('  - ' + f)); }
  out('\n結果: ' + (FIXTURES.length - totalFail) + '/' + FIXTURES.length + ' フィクスチャ合格' + (totalFail ? '（不合格 ' + totalFail + '）' : ''));
  if (browser) { (mon.oom[mon.chunk] = mon.oom[mon.chunk] || {}).close = oomSweep(); browserUp = false; await browser.close(); }
  srv.close();
  printMemSummary();
  process.exit(totalFail ? 1 : 0);
}
main().catch(e => { console.error(e); try { printMemSummary(); } catch (e2) { /* 記録は補助 */ } process.exit(2); });
