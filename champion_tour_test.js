#!/usr/bin/env node
/*
 * champion_tour_test.js — 大会（3レース・TOUR_POINTS [5,3,2,1]・合計12点で優勝・diff=hard）の優勝率を測る（2026-12-19 チャンピオン制）
 * 実行: node champion_tour_test.js [trials=3000] [seed=20261219]
 *       BONUS_SWEEP="680,800" で測る階級ボーナスの候補を指定（既定は index.html の RANKS から読む）
 * しくみ: balance_harness.js のソースを読み込み（末尾の main() だけ外して）、その runRace（本体と同じ固定刻み・地形・スタミナ・ダッシュ・交代の再現）を使う。
 *   harness 本体は変更しない。CPU は hard の抽選表＋速さボーナス＝階級ボーナス（本体の curDiff/curBonus と同じ）。
 *
 * 測定の前提（プレイヤー操作の再現範囲）:
 *   - ダッシュ: 'opt'（連打モデルで上限まで積み、減り始める直前にだけ押し足す＝ほぼ最適な連打）／交代: ハーネスの規則（残量35%未満で、残量割合が最大の控えへ。CD つき）
 *   - とくぎ（スキル）は未再現（ハーネスにモデルが無い）。よって「とくぎを使えば少し有利」の分は含まない＝やや辛めの測定
 *   - 地形対策: 各レース前にコースが分かる前提で、候補ロスターから「そのコースでの実効速さ（地形倍率×仕掛け倍率）の平均」が高い3体を選ぶ（最適に近い編成）
 *   - ロスター: ガチャで出るUR・SEC（コンプ報酬・特別SECは除く）のうち基礎4ステ合計が大きい上位 ROSTER_N 体。各体の個体差は試行ごとに新規抽選
 *   - 最大育成: Lv30（Lv20＋凸10）／Lv20級: Lv20（凸なし）。どちらも同じロスターから地形で選ぶ
 */
'use strict';
const fs = require('fs'), path = require('path');
const TRIALS = Number(process.argv[2]) || 3000, SEED = Number(process.argv[3]) || 20261219;
const ROSTER_N = Number(process.env.ROSTER_N || 12);
const HARNESS = fs.readFileSync(path.join(__dirname, 'balance_harness.js'), 'utf8').replace(/^#!.*\n/, '').replace(/\nmain\(\);\s*$/, '\n');
if (/\nmain\(\);/.test(HARNESS)) throw new Error('balance_harness.js の末尾の main() を外せませんでした');
const H = new Function('require', '__dirname', 'process', HARNESS + '\nreturn { runRace, DINOS, C, COURSES, CPU_RATES, COMP_REWARD_IDS, newRoll, effStats, terrainMultP, gimMult, mulberry32, setGT: f => { gachaTeam = f; }, setCpu: f => { cpuStats = f; }, setSeed: s => { rnd = mulberry32(s); } };')(require, __dirname, { argv: ['node', 'x'], env: {}, exitCode: 0 });

const SRC = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const rk = (SRC.match(/var RANKS = (\[[\s\S]*?\n  \]);/) || [])[1] || '[]';
const RANKS = new Function('return ' + rk.replace(/\/\/.*$/gm, ''))();
const rankOf = n => RANKS.find(r => r.name === n) || {};

// CPU 個体：階級の cpuLv／cpuCount／rates／bonus（index.html の makeCpuOwned と同じ仮想 owned）。環境変数 CPU_LV／CPU_COUNT／CPU_RATES_ENV('UR:60,SSR:40')／BONUS_SWEEP で上書き可
let curParams = null;   // { cpuLv, cpuCount, rates }
H.setCpu((dino, diffBonus) => {
  const st = curParams && curParams.cpuLv ? H.effStats(dino, { lv: curParams.cpuLv, count: curParams.cpuCount | 0, roll: H.newRoll(dino.rarity) }) : H.effStats(dino, { lv: 1, roll: H.newRoll(dino.rarity) });
  st.speed += diffBonus;
  return st;
});
const parseRates = str => str.split(',').map(x => [x.split(':')[0], Number(x.split(':')[1])]);
let RATES = H.CPU_RATES.hard;
const POINTS = [5, 3, 2, 1], RACES = 3, WIN = 12;
const hardCourses = H.COURSES.filter(c => c.diff === 'hard' && !c.opt);
const RAR = (process.env.ROSTER_RAR || 'UR,SEC').split(',');
const gacha = H.DINOS.filter(d => RAR.includes(d.rarity) && !H.COMP_REWARD_IDS.includes(d.id) && d.id !== 'kouryu');   // 黄龍もガチャ・CPUに出ない（ハーネスの除外表には無いのでここで除く）
const baseTotal = d => { const s = H.effStats(d, { lv: 1, roll: [0, 0, 0, 0] }); return s.speed + s.stamina + s.power + s.guts; };
const ROSTER = gacha.map(d => ({ d, t: baseTotal(d) })).sort((a, b) => b.t - a.t).slice(0, ROSTER_N).map(x => x.d);

let nextRng = H.mulberry32(SEED + 1);
// 1大会。lv=育成レベル、bonus=CPU 速さボーナス。戻り値: 合計点
function tournament(lv, bonus, optTerrain) {
  const rolls = ROSTER.map(d => ({ d, st: H.effStats(d, { lv, roll: H.newRoll(d.rarity) }) }));
  let pts = 0;
  for (let n = 0; n < RACES; n++) {
    const course = hardCourses[Math.floor(nextRng() * hardCourses.length)];
    const score = m => { let s = 0; for (let k = 0; k < 6; k++) { const tid = course.segs[k]; s += m.st.speed * H.terrainMultP(m.d, tid, m.st.power) * H.gimMult(course.gim[k] || null, m.d, m.st.power); } return s / 6; };
    const team = (optTerrain ? rolls.slice().sort((a, b) => score(b) - score(a)) : rolls).slice(0, 3);
    H.setGT(() => team.map(m => ({ dino: m.d, st: m.st })));
    const r = H.runRace({ gacha: 1, lv, pick: 'top' }, 'hard', true, course.id, { rates: RATES, bonus, other: 0 });
    pts += POINTS[r.rank - 1] || 0;
  }
  return pts;
}
function winRate(lv, bonus, optTerrain) {
  H.setSeed(SEED); nextRng = H.mulberry32(SEED + 1);
  let w = 0, sum = 0;
  for (let i = 0; i < TRIALS; i++) { const p = tournament(lv, bonus, optTerrain); sum += p; if (p >= WIN) w++; }
  return { win: w / TRIALS, avgPts: sum / TRIALS };
}

// 1レースの1位率（最大育成Lv30・地形最適3体・ダッシュopt）。courseId 未指定なら hard コースから無作為。CPU は curParams（null なら Lv1）
function singleWin(lv, bonus, courseId, N) {
  H.setSeed(SEED); nextRng = H.mulberry32(SEED + 1);
  let w = 0;
  for (let i = 0; i < N; i++) {
    const rolls = ROSTER.map(d => ({ d, st: H.effStats(d, { lv, roll: H.newRoll(d.rarity) }) }));
    const course = courseId ? H.COURSES.find(c => c.id === courseId) : hardCourses[Math.floor(nextRng() * hardCourses.length)];
    const score = m => { let s = 0; for (let k = 0; k < 6; k++) { const tid = course.segs[k]; s += m.st.speed * H.terrainMultP(m.d, tid, m.st.power) * H.gimMult(course.gim[k] || null, m.d, m.st.power); } return s / 6; };
    const team = rolls.slice().sort((a, b) => score(b) - score(a)).slice(0, 3);
    H.setGT(() => team.map(m => ({ dino: m.d, st: m.st })));
    const r = H.runRace({ gacha: 1, lv, pick: 'top' }, 'hard', true, course.id, { rates: RATES, bonus, other: 0 });
    if (r.rank === 1) w++;
  }
  return w / N;
}
console.log('champion_tour_test: trials=' + TRIALS + ' seed=' + SEED + ' roster=' + ROSTER.map(d => d.id).join(','));
console.log('index.html RANKS: ' + RANKS.map(r => r.name + '=' + r.bonus + (r.cpuLv ? '(Lv' + r.cpuLv + '/凸' + (r.cpuCount - 1) + ')' : '')).join(' / '));
console.log('標準誤差の目安: ±' + (Math.sqrt(0.25 / TRIALS) * 100).toFixed(1) + 'pt（最大、1σ）');
// RANK_NAMES="プラチナ,マスター,チャンピオン" の階級を、index.html の値（または環境変数の上書き）で測る。BONUS_SWEEP があれば bonus だけ振る
const names = (process.env.RANK_NAMES || 'プラチナ,マスター,チャンピオン').split(',');
for (const nm of names) {
  const rk0 = rankOf(nm);
  const cpuLv = process.env.CPU_LV ? +process.env.CPU_LV : rk0.cpuLv, cpuCount = process.env.CPU_COUNT ? +process.env.CPU_COUNT : rk0.cpuCount;
  RATES = process.env.CPU_RATES_ENV ? parseRates(process.env.CPU_RATES_ENV) : (rk0.rates ? rk0.rates.map(x => [x.r, x.p]) : H.CPU_RATES.hard);
  curParams = { cpuLv, cpuCount };
  const sweep = process.env.BONUS_SWEEP ? process.env.BONUS_SWEEP.split(',').map(Number) : [rk0.bonus];
  console.log('--- ' + nm + ' cpuLv=' + cpuLv + ' cpuCount=' + cpuCount + ' rates=' + JSON.stringify(RATES));
  console.log('bonus | 最大育成Lv30(地形最適) | Lv20級(地形最適) | 参考:最大育成・地形なし');
  for (const b of sweep) {
    const a = winRate(30, b, true), c2 = winRate(20, b, true), d = winRate(30, b, false);
    console.log(String(b).padStart(5) + ' | ' + (a.win * 100).toFixed(1) + '% (平均' + a.avgPts.toFixed(1) + '点) | ' + (c2.win * 100).toFixed(1) + '% (平均' + c2.avgPts.toFixed(1) + '点) | ' + (d.win * 100).toFixed(1) + '%');
  }
  if (process.env.SINGLE) console.log('  1レース1位率(最大育成): ' + (singleWin(30, rk0.bonus, null, TRIALS) * 100).toFixed(1) + '%');
}
if (process.env.SINGLE) {
  // 参考：現行チャレンジ r1（Lv1個体・速さ+CH_R1_BONUS・抽選表 SSR60/UR40・adventure コース）
  curParams = null; RATES = [['SSR', 60], ['UR', 40]];
  console.log('参考 現行r1(bonus1300,Lv1,adventure) 最大育成の1レース1位率: ' + (singleWin(30, 1300, 'adventure', TRIALS) * 100).toFixed(1) + '%');
}
