#!/usr/bin/env node
/*
 * balance_harness.js — ダイノ・ダッシュ バランス測定用シミュレーションハーネス
 * 実行: node balance_harness.js [seed] [races]     （既定 seed=20261207, races=1000）
 * index.html は読むだけで一切変更しない。恐竜データ表(DINOS/STATS)と、セルフチェック用の定数は index.html のソース文字列から読み取る。
 *
 * ===== index.html の現行レース計算から再現した定数・計算式（2026-12-09 時点の index.html を読んで転記） =====
 * [基礎ステータス]  effStat = 基礎値 + (Lv-1)*LV_STEP(15) + 個体差roll[k]   （全4ステータス: 速さ/スタミナ/パワー/ガッツ）。2026-12-15：かぶりbonusは廃止（かぶり=凸+1=Lv+1。EXP上限Lv20＋凸10＝最大Lv30）
 *   基礎値は baseStat 変換（帯の拡大＋特化型）後の値。ガチャ編成条件のかぶりは Lv に min(10, 入手回数-1) を足して表す
 * [個体差 newRoll]  速さ: ROLL_SPEED[rarity] (N,R:-30..30 / SR:-40..40 / SSR,UR,SEC:-30..50)、他3ステータス: -50..50。各々一様整数
 * [コース/区間]     pickCourse: 難易度ごとの COURSES から一様抽選。区間数 SEG_N=6、segIndex=floor(pos*6)（0..5）
 *   初級: grass/mountain/water、中級: badland/volcano/river、上級: jungle/snow/sea（各コースに segs[6] と gim{区間:hurdle|slope}）
 * [地形倍率]        terrainMult: 得意系統 → 軽 GOOD_MULT 1.15 / 重 HEAVY_GOOD_MULT 1.25
 *                   苦手系統 → 軽 BAD_MULT 0.9 / 重 HEAVY_BAD_MULT 0.8。SR以上(SR,SSR,UR,SEC)は苦手緩和 SR_BAD_MULT 0.95 / SR_HEAVY_BAD_MULT 0.9
 *                   得意系統: AFFINITY[type].good、SSR/UR/SEC はさらに AFFINITY_EXTRA[type].good2。苦手: AFFINITY[type].bad
 *   パワー補正 powerAdjust（重い地形のみ）: k=min(1, power/2000)、mult<1 → 1-(1-mult)*(1-k)、mult>1 → mult+(mult-1)*k
 *   ドラゴン特例(type==='dragon'): 飛べるので重い地形の影響を半分だけ受ける（軽い倍率と本来の倍率の中間）、パワー補正なし（スタミナ消費は通常の terrainMult で判定）
 * [仕掛け gim]      hurdle: 得意型(smallCarn,ornitho,pterosaur,dragon)=1.0 / 苦手型(sauropod,ankylo,stego,marine)=0.86 / 他=0.93
 *                   slope : round((0.87+0.13*clamp(power,0,1500)/1500)*1000)/1000
 * [速度]            v = speed*factor*cmult*gm*staMult(sta/staMax,guts)*dashMult*TRACK_TIME_K(1/38400)。factor=0.8..1.2、0.4秒ごとに再抽選
 * [スタミナ(レース中)] 毎レース満タン開始。消費 = STA_DRAIN 930 * 進んだ距離 * k、k: 苦手地形×1.3(STA_BAD_K) / 重い地形×1.2(STA_HEAVY_K) / ダッシュ中×2(STA_DASH_K)
 *   staMult: 残り50%以上は1.0、以下で 1-(STA_DROP_MAX 0.25 - STA_DROP_GUTS 0.13*guts/1500(guts は0..1500にクランプ))*((0.5-ratio)/0.5)
 * [ダッシュ/げんき]  げんきゲージ=スタミナ実効値で満タン開始、毎秒 STAMINA_REGEN 60 回復(上限=スタミナ)。ダッシュ(連打、2026-12-10／2026-12-17弱体化): 1回押すごとに げんき-DASH_COST 200、速度ボーナス+DASH_STEP 0.05（上限 DASH_CAP 0.15＝最大×1.15）。
 *                   DASH_HOLD 0.6秒 押さないと DASH_DECAY 0.3秒ごとに-0.05 で 0 に戻る。ボーナスが付いている間はレース中スタミナ消費×2。げんき<DASH_COST なら押せない。CPU のダッシュ(とくぎ経由)は従来のまま
 *   ※ダッシュ規則はこのハーネスで固定: 'opt'(=dash:true) 上限まで積んだら減り始める直前にだけ押し足す／'mash' 0.125秒ごとに押し続ける（測定用。条件表は opt）
 * [CPU]             3体を rollDino で抽選: rarity をRATES(SEC0.1/UR1/SSR5/SR14/R30/N49.9 %)で抽選→同レア度の全種から一様、既出は除外（自分の種は除外しない）
 *                   ステータス = effStats(Lv1, かぶり0, newRoll(rarity)) で、speed に難易度補正(初級0/中級+320/上級+600)を加算（速さのみ）
 * [難易度・賞金]    DIFFS: easy bonus0 len1.0 prizes[600,400,240,160] / mid bonus320 len1.15 [900,600,360,240] / hard bonus600 len1.3 [1200,800,480,320]（len=コースの長さ倍率: 速度は /len、スタミナ消費は ×len）
 * [順位/コイン]     4走者（レーンはシャッフルだが結果に無関係）。3体ゴールした時点でレース終了。finishTime昇順、未ゴールは Infinity 扱いで pos 降順。
 *                   コイン = prizes[順位-1]（順位=1..4）
 * [時間刻み]        実機は requestAnimationFrame の dt（上限0.1秒）。ここでは 60fps 相当の固定 dt=1/60 秒で再現（差異はこの1点）
 *
 * 測定条件（各条件 N レース、自分は1体のみ、個体差はレースごとに入手時と同じ分布で抽選）:
 *   A: 上級 SSR Lv1 ornithocheirus ダッシュなし（2026-12-12 giga の UR 化で差し替え。旧giga 4391に最も近い現SSR：速さ寄り[1280,1006,990,1121]=4397） / B: 上級 UR Lv10 tyranno(かぶり+150) ダッシュあり / C: 初級 N Lv1 teleocrater ダッシュあり
 *   C/D は N Lv1 teleocrater（2026-12-12 troodon が SSR になったため差し替え。旧troodon[580,300,300,428]と速さが同じで勝率も近いN[580,358,314,375]。同じ小型肉食の aorun は4.4%で基準外だった＝目的未達）。D: teleocrater Lv1 ダッシュあり 初級・上級 / E: giga(UR化後) Lv1 ダッシュあり 初級・上級
 *   F/G/H（標準条件・3体チーム＋交代）: 各レア度の中央値の種を自動選択（medianDino）。F=初級N Lv1 / F-R=初級R Lv1（参考）/ G=初級N Lv10 / H=中級SR Lv1。交代規則は runRace 内の注釈と出力を参照
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SEED = Number(process.argv[2]) || 20261207;
const RACES = Number(process.argv[3]) || 1000;
const BATE = !!process.env.BATE;   // BATE=1 のときだけ バテ時間割合を集計（乱数は消費しない＝通常の結果は不変）
const HTML_PATH = path.join(__dirname, 'index.html');
const SRC = fs.readFileSync(HTML_PATH, 'utf8');

// ---------- 乱数（mulberry32、固定シード） ----------
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let rnd = mulberry32(SEED);

// ---------- index.html から恐竜データ表を読む ----------
function extractLiteral(startRe, endRe, wrapOpen, wrapClose) {
  const s = SRC.search(startRe);
  if (s < 0) throw new Error('見つからない: ' + startRe);
  const from = SRC.indexOf(wrapOpen, s);
  const rest = SRC.slice(from);
  const e = rest.search(endRe);
  if (e < 0) throw new Error('終端が見つからない: ' + endRe);
  return rest.slice(0, e) + '\n' + wrapClose;
}
const dinosText = extractLiteral(/var DINOS = \[/, /\n  \];/, '[', ']');
const statsText = extractLiteral(/var STATS = \{/, /\n  \};/, '{', '}');
const DINOS = vm.runInNewContext('(' + dinosText + ')');
const STATS = vm.runInNewContext('(' + statsText + ')');
const DINO_BY_ID = {};
DINOS.forEach(d => { DINO_BY_ID[d.id] = d; const s = STATS[d.id]; d.stamina = s[0]; d.power = s[1]; d.guts = s[2]; });

const CH1B_DEFAULT = 1460, CH1L_DEFAULT = 2.0;   // index.html の CH_R1_BONUS / CH_R1_LEN と同期（セルフチェックで照合）
// ---------- 再現した定数（セルフチェックで index.html の文字列と照合する） ----------
const C = {
  LV_STEP: 15, EXP_MAX_LV: 20, TOTSU_MAX: 10, LV_ABS_MAX: 30,   // 2026-12-15 レベル＆凸：かぶりボーナス（MAX_BONUS/DUP_BONUS）と MAX_LV を廃止し、EXP_MAX_LV/TOTSU_MAX/LV_ABS_MAX に置き換え
  ROLL_SPEED: { N: [-30, 30], R: [-30, 30], SR: [-40, 40], SSR: [-30, 50], UR: [-30, 50], SEC: [-30, 50] },
  RATES: [['SEC', 0.1], ['UR', 1], ['SSR', 5], ['SR', 14], ['R', 30], ['N', 49.9]],
  DIFFS: {
    easy: { bonus: Number(process.env.B_EASY || 0), len: Number(process.env.L_EASY || 1.0), prizes: [600, 400, 240, 160] },
    mid: { bonus: Number(process.env.B_MID || 320), len: Number(process.env.L_MID || 1.15), prizes: [900, 600, 360, 240] },
    hard: { bonus: Number(process.env.B_HARD || 600), len: Number(process.env.L_HARD || 1.3), prizes: [1200, 800, 480, 320] }
  },
  SEG_N: 6, TRACK_TIME_K: 1 / 38400,
  GOOD_MULT: 1.15, BAD_MULT: 0.9, HEAVY_GOOD_MULT: 1.25, HEAVY_BAD_MULT: 0.8,
  SR_BAD_MULT: 0.95, SR_HEAVY_BAD_MULT: 0.9, SUPER_GOOD_MULT: 1.30,
  DASH_STEP: 0.05, DASH_CAP: 0.15, DASH_HOLD: 0.6, DASH_DECAY: 0.3, DASH_COST: Number(process.env.DC || 200),
  DASH_MULT: 1.4, DASH_TIME: 1, STAMINA_REGEN: 60,
  STA_DRAIN: Number(process.env.SD || 930), STA_BAD_K: 1.3, STA_HEAVY_K: 1.2, STA_DASH_K: 2,
  STA_DROP_MAX: 0.25, STA_DROP_GUTS: 0.13,
  DASH_STA_MIN: Number(process.env.DSM ?? 0.25),   // プレイヤーモデルの方針（本体の定数ではない＝セルフチェック対象外）: 走者のスタミナ残量割合がこれ未満の間はダッシュを押さない（バテ回避）。0で従来の「残量無視」
  STA_EMPTY_MULT: Number(process.env.SEM || 0.75),   // スタミナ0（バテバテ）の追加減速。index.html の STA_EMPTY_MULT と一致させる（セルフチェック対象）
  HURDLE_MULT_MID: 0.93, HURDLE_MULT_BAD: 0.86,
  HURDLE_GOOD: ['smallCarn', 'ornitho', 'pterosaur', 'dragon'],
  HURDLE_BAD: ['sauropod', 'ankylo', 'stego', 'marine'],
  DT: 1 / 60,
  SWAP_CD: 3, SWAP_TRIGGER: 0.35, CB_BATON_RATE: 0.15, CB_BATON_CAP: 1.15   // SWAP_CD/CB_BATON_* は index.html の SWAP_CD/CB_BATON_* と同値。SWAP_TRIGGER は本ハーネス独自の判断規則
};
const TERRAINS = {
  shibafu: { fam: 'grass', heavy: false }, kusamura: { fam: 'grass', heavy: true },
  sunachi: { fam: 'stone', heavy: false }, iwaba: { fam: 'stone', heavy: true },
  ike: { fam: 'water', heavy: false }, numa: { fam: 'water', heavy: true },
  yuki: { fam: 'ice', heavy: false }, koori: { fam: 'ice', heavy: true },
  yakeato: { fam: 'fire', heavy: false }, yougan: { fam: 'fire', heavy: true },
  kougen: { fam: 'wind', heavy: false }, arashi: { fam: 'wind', heavy: true }
};
const AFFINITY = {
  bigCarn: { good: 'grass', bad: 'water', good3: 'fire' }, smallCarn: { good: 'ice', bad: 'fire', good3: 'wind' },
  sauropod: { good: 'grass', bad: 'ice', bad2: 'wind', good3: 'fire' }, ceratops: { good: 'stone', bad: 'water', good3: 'water' },
  stego: { good: 'stone', bad: 'fire', bad2: 'wind', good3: 'grass' }, ankylo: { good: 'fire', bad: 'ice', good3: 'grass' },
  ornitho: { good: 'water', bad: 'stone', good3: 'wind' }, pterosaur: { good: 'stone', bad: 'ice', good3: 'wind' },
  marine: { good: 'water', bad: 'fire', good3: 'wind' }, dragon: { good: 'fire', bad: 'ice', good3: 'wind' }
};
const AFFINITY_EXTRA = {
  bigCarn: 'stone', smallCarn: 'grass', sauropod: 'water', ceratops: 'grass', ankylo: 'stone',
  ornitho: 'ice', stego: 'ice', pterosaur: 'grass', marine: 'ice', dragon: 'stone'
};
// SECは種ごとの適性（index.html の SEC_AFFINITY / SEC_SUPER と同期。セルフチェック対象）。2026-12-15：実物に合わせて追加（それまでは汎用ドラゴン型だった）
const SEC_AFFINITY = {
  dragon: { good: 'fire', good2: 'stone', bad: 'ice', good3: 'wind' }, phoenix: { good: 'fire', good2: 'grass', bad: 'water', good3: 'wind' },
  griffin: { good: 'stone', good2: 'grass', bad: 'fire', good3: 'wind' }, cerberus: { good: 'fire', good2: 'stone', bad: 'water', good3: 'ice' },
  kirin: { good: 'grass', good2: 'water', bad: 'fire', good3: 'wind' }, jormungandr: { good: 'water', good2: 'ice', bad: 'fire', good3: 'wind' },
  hydra: { good: 'water', good2: 'grass', bad: 'fire', good3: 'stone' }, fenrir: { good: 'ice', good2: 'stone', bad: 'fire', good3: 'wind' },
  kraken: { good: 'water', good2: 'stone', bad: 'fire', good3: 'ice' }, chimera: { good: 'fire', good2: 'stone', bad: 'water', good3: 'wind' },
  pegasus: { good: 'wind', good2: 'grass', bad: 'fire', good3: 'water' }, kouryu: { good: 'stone', good2: 'fire', bad: 'water', good3: 'wind' },
  bahamut: { good: 'water', good2: 'ice', bad: 'fire', good3: 'wind' },
  fafnir: { good: 'grass', good2: 'stone', bad: 'ice', good3: 'water' }, azidahaka: { good: 'stone', good2: 'wind', bad: 'ice', good3: 'grass' },   // 第B期（2026-12-16）
  typhon: { good: 'fire', good2: 'wind', bad: 'ice', good3: 'stone' }, revelation: { good: 'fire', good2: 'wind', bad: 'water', good3: 'stone' },
  behemoth: { good: 'grass', good2: 'stone', bad: 'water', good3: 'fire' }, surtr: { good: 'fire', good2: 'stone', bad: 'ice', good3: 'wind' }, yog: { good: 'wind', good2: 'ice', good3: 'grass' },   // 2026-12-19 特別SEC3体
  soseiryu: { good: 'wind', good2: 'fire', good3: 'stone' }   // 2026-12-17 苦手なし（氷は○）。コンプ報酬（第2期＋第B期）
};
const SEC_SUPER = {
  dragon: 'yougan', phoenix: 'yakeato', griffin: 'iwaba', cerberus: 'sunachi', kirin: 'shibafu', jormungandr: 'koori',
  hydra: 'numa', fenrir: 'yuki', kraken: 'ike', chimera: 'kougen', pegasus: 'arashi', kouryu: 'kusamura',
  bahamut: 'ike', fafnir: 'numa', azidahaka: 'sunachi', typhon: 'yougan', revelation: 'yakeato', soseiryu: 'kougen',
  behemoth: 'shibafu', surtr: 'yougan', yog: 'arashi'   // 2026-12-19 特別SEC3体
};
const COURSES = [
  { id: 'grass', segs: ['shibafu', 'shibafu', 'kusamura', 'shibafu', 'ike', 'shibafu'], gim: { 1: 'hurdle', 3: 'hurdle' }, diff: 'easy' },
  { id: 'mountain', segs: ['sunachi', 'shibafu', 'iwaba', 'sunachi', 'shibafu', 'iwaba'], gim: { 2: 'slope', 5: 'slope' }, diff: 'easy' },
  { id: 'water', segs: ['ike', 'ike', 'shibafu', 'numa', 'ike', 'shibafu'], gim: { 2: 'hurdle' }, diff: 'easy' },
  { id: 'badland', segs: ['sunachi', 'kusamura', 'sunachi', 'ike', 'kusamura', 'sunachi'], gim: { 1: 'hurdle', 5: 'slope' }, diff: 'mid' },
  { id: 'volcano', segs: ['yakeato', 'yougan', 'sunachi', 'yakeato', 'yougan', 'yakeato'], gim: { 2: 'hurdle', 4: 'slope' }, diff: 'mid' },
  { id: 'river', segs: ['ike', 'numa', 'shibafu', 'ike', 'numa', 'shibafu'], gim: { 2: 'hurdle', 5: 'hurdle' }, diff: 'mid' },
  { id: 'jungle', segs: ['kusamura', 'shibafu', 'numa', 'kusamura', 'shibafu', 'kusamura'], gim: { 1: 'hurdle', 4: 'slope' }, diff: 'hard' },
  { id: 'snow', segs: ['yuki', 'koori', 'sunachi', 'yuki', 'koori', 'yuki'], gim: { 1: 'slope', 4: 'slope' }, diff: 'hard' },
  { id: 'sea', segs: ['ike', 'numa', 'numa', 'ike', 'numa', 'ike'], gim: { 3: 'hurdle' }, diff: 'hard' },
  // 新コース（かぜ系統）。既存条件A〜Hの乱数列・コース抽選を変えないため、通常の抽選には含めず cond.course で指定したときだけ使う（opt:true）
  { id: 'sky', segs: ['kougen', 'shibafu', 'arashi', 'kougen', 'shibafu', 'arashi'], gim: { 4: 'slope' }, diff: 'mid', opt: true },
  // 混ぜこぜコース5件（2026-12-12）。既存条件の乱数列・コース抽選を変えないため opt:true（cond.course 指定時だけ使う。MIX=1 で通常抽選にも含める）
  { id: 'satoyama', segs: ['shibafu', 'sunachi', 'shibafu', 'ike', 'shibafu', 'sunachi'], gim: { 3: 'hurdle' }, diff: 'easy', opt: true },
  { id: 'gorge', segs: ['iwaba', 'ike', 'sunachi', 'numa', 'shibafu', 'iwaba'], gim: { 1: 'hurdle', 5: 'slope' }, diff: 'mid', opt: true },
  { id: 'sunset', segs: ['kusamura', 'yakeato', 'kougen', 'sunachi', 'kusamura', 'kougen'], gim: { 2: 'hurdle', 4: 'slope' }, diff: 'mid', opt: true },
  { id: 'adventure', segs: ['kusamura', 'iwaba', 'numa', 'koori', 'yougan', 'arashi'], gim: { 2: 'hurdle', 4: 'slope' }, diff: 'hard', opt: true },
  { id: 'adventure2', segs: process.env.CH1SEGS ? process.env.CH1SEGS.split(',') : ['kusamura', 'iwaba', 'numa', 'koori', 'yougan', 'arashi', 'kusamura', 'iwaba'], gim: { 2: 'hurdle', 4: 'slope', 6: 'slope' }, diff: 'hard', opt: true },   // r1専用の8区間（2026-12-19。本体は only:'r1'。ここでも opt:true＝cond.course 指定時だけ）
  { id: 'hikyo', segs: ['yougan', 'yuki', 'ike', 'iwaba', 'arashi', 'kusamura'], gim: { 1: 'slope', 3: 'hurdle' }, diff: 'hard', opt: true }
];

// ---------- 個体差・ステータス ----------
function newRoll(rarity) {
  const out = [];
  for (let k = 0; k < 4; k++) {
    const rg = k === 0 ? (C.ROLL_SPEED[rarity] || C.ROLL_SPEED.N) : [-50, 50];
    out.push(rg[0] + Math.floor(rnd() * (rg[1] - rg[0] + 1)));
  }
  return out;
}
const STAT_KEYS = ['speed', 'stamina', 'power', 'guts'];
// --- 基礎ステータス変換（2026-12-09 index.html の baseStat を転記：帯の拡大＋特化型） ---
const STAT_NEW_BANDS = { N: [300, 580], R: [500, 820], SR: [680, 1060], SSR: [860, 1280], UR: [1020, 1480], SEC: [1400, 1560] };
// 神枠・コンプ報酬の専用帯（2026-12-16：黄龍の専用帯を表に一般化し、コンプ報酬3体の帯を追加。index.html の STAT_SPECIAL_BANDS と同じ。種データは第2期で追加）
const STAT_SPECIAL_BANDS = { bahamut: [1480, 1630], fafnir: [1527, 1707], azidahaka: [1576, 1756], typhon: [1640, 1800], kouryu: [1804, 1980], revelation: [1996, 2236], soseiryu: [2250, 2450], behemoth: [1500, 1680], surtr: [1620, 1800], yog: [1850, 2100] };
const STAT_TYPE_TILT = {
  bigCarn: [0.05, -0.06, 0.08, -0.07], smallCarn: [0.08, -0.03, -0.08, 0.03],
  sauropod: [-0.08, 0.08, 0.06, -0.06], ceratops: [-0.08, -0.05, 0.07, 0.06],
  stego: [-0.08, 0.00, 0.05, 0.03], ankylo: [-0.08, 0.05, 0.01, 0.02],
  ornitho: [0.08, 0.02, -0.08, -0.02], pterosaur: [0.08, -0.08, -0.01, 0.01],
  marine: [-0.03, 0.08, 0.03, -0.08], dragon: [0.05, -0.05, 0.08, -0.08]
};
const STAT_SPREAD_K = 1.5, STAT_FLOOR = 100, STAT_SPEED_FLOOR_RATIO = 0.65;
// 旧帯は 2026-12-10 のレア度変更前の実測値で固定（index.html の STAT_OLD_BANDS と同じ。DINOS から測り直さない）。セルフチェックでソースと照合する
const STAT_OLD_BANDS = {
  N: [[400, 620], [400, 620], [400, 620], [400, 620]], R: [[480, 698], [480, 700], [480, 700], [480, 700]],
  SR: [[560, 780], [560, 780], [560, 780], [560, 780]], SSR: [[640, 860], [640, 860], [640, 860], [640, 860]],
  UR: [[720, 920], [720, 920], [720, 920], [720, 920]], SEC: [[960, 999], [960, 999], [955, 999], [960, 999]]
};
// 完全一致の解消（星0の基礎値のみ）：帯の端に張り付いた値を 順位×STAT_TIE_STEP だけ端から内側へ
const STAT_TIE_STEP = 2;
const STAT_TIE_RANK = {
  turiasaurus: 0, chuanjiesaurus: 1, sauroposeidon: 2,
  suuwassea: 0, dinheirosaurus: 1, alamosaurus: 3, patagosaurus: 4,
  riojasaurus: 0, endoceras: 1, alvarezsaurus: 0, pelecanimimus: 1, proto: 1, iguano: 1,
  qianzhousaurus: 1, paralitherizinosaurus: 2, kelmayisaurus: 3, archaeopteryx: 1, galli: 2, compso: 3, carno: 1, corytho: 2, pachy: 3, maia: 4, tenonto: 1, hypsilo: 2, mutta: 3, kamui: 4, rhamphorhynchus: 1, miragaia: 1, ovirap: 1, troodon: 2, psittaco: 1, bahariasaurus: 1, dynamoterror: 2, lamplughsaura: 1, moganopterus: 1, huanansaurus: 1,
  abelisaurus: 2, hadrosaurus: 5
};
const _statBaseCache = {};
function statBaseValues(dino) {
  const hit = _statBaseCache[dino.id];
  if (hit) return hit;
  const ob = STAT_OLD_BANDS[dino.rarity] || STAT_OLD_BANDS.N, nb = STAT_SPECIAL_BANDS[dino.id] || (STAT_NEW_BANDS[dino.rarity] || STAT_NEW_BANDS.N);   // 黄龍の専用帯
  const v = STAT_KEYS.map((key, k) => {
    const o = ob[k], t = o[1] > o[0] ? Math.min(1, Math.max(0, (dino[key] - o[0]) / (o[1] - o[0]))) : 0.5;
    return nb[0] + t * (nb[1] - nb[0]);
  });
  const mean = (v[0] + v[1] + v[2] + v[3]) / 4;
  const tilt = STAT_TYPE_TILT[dino.type] || [0, 0, 0, 0];
  let out = v.map((x, k) => {
    const y = mean + (x - mean) * STAT_SPREAD_K + tilt[k] * mean;
    return Math.max(STAT_FLOOR, Math.round(Math.min(nb[1], Math.max(nb[0], y))));
  });
  const spFloor = Math.max(nb[0], Math.round(mean * STAT_SPEED_FLOOR_RATIO));
  if (out[0] < spFloor) out[0] = spFloor;
  const tr = STAT_TIE_RANK[dino.id];
  if (tr) out = out.map(x => x <= nb[0] ? x + tr * STAT_TIE_STEP : (x >= nb[1] ? x - tr * STAT_TIE_STEP : x));
  _statBaseCache[dino.id] = out;
  return out;
}
function baseStat(dino, k) { return statBaseValues(dino)[k]; }
const NO_TRANSFORM = !!process.env.NO_TRANSFORM;
function effStat(dino, o, k) { return (NO_TRANSFORM ? dino[STAT_KEYS[k]] : baseStat(dino, k)) + (o.lv - 1) * C.LV_STEP + o.roll[k]; }
function effStats(dino, o) { return { speed: effStat(dino, o, 0), stamina: effStat(dino, o, 1), power: effStat(dino, o, 2), guts: effStat(dino, o, 3) }; }
// STATSUM=1：コンプ報酬の強さ階段の確認用（Lv10・個体差0・かぶり0の4ステ合計を出して終了。乱数・測定には影響しない）
if (process.env.STATSUM) { ['dragon', 'jormungandr', 'hydra', 'bahamut', 'fafnir', 'azidahaka', 'typhon', 'kouryu', 'revelation', 'soseiryu'].forEach(id => { const d = DINO_BY_ID[id]; const b = statBaseValues(d).map(x => Math.round(x)); const t = b.reduce((x, y) => x + y, 0) + 9 * 15 * 4; console.log(id, '基礎[速/ス/パ/ガ]=' + JSON.stringify(b), 'Lv10合計=' + t); }); process.exit(0); }
function cpuStats(dino, diffBonus, otherBonus, maxLv) {
  const st = effStats(dino, { lv: maxLv || 1, roll: newRoll(dino.rarity) });   // maxLv＝r1の最大個体モデル（本体 makeCpuMaxOwned：lv=LV_ABS_MAX。凸はレベルに換算済み）
  st.speed += diffBonus;
  if (otherBonus) { st.stamina += otherBonus; st.power += otherBonus; st.guts += otherBonus; }   // チャレンジ限定の otherBonus 方式（CH1_OTHER 等で指定したときだけ。既定0＝乱数消費も結果も不変）
  return st;
}

// ---------- CPU の種の抽選 ----------
function rollRarity(rates) {
  const x = rnd() * 100; let acc = 0;
  for (const [r, p] of (rates || C.RATES)) { acc += p; if (x < acc) return r; }
  return 'N';
}
const STAGES = {
  1: { N: 35, R: 30, SR: 20, SSR: 10, UR: 4.5 },
  2: { N: 20, R: 28, SR: 27, SSR: 17, UR: 7.5 },
  3: { N: 10, R: 25, SR: 30, SSR: 25, UR: 9.5 }
};
const STAGE = Number(process.env.STAGE || 0);
const CPU_RATES = {};
// 通常レースの中級だけ専用のレア度表（本体 index.html の CPU_RATES.mid と同期。SECなし）。MID_RATES='N,R,SR,SSR,UR'(%) で候補を試せる（その間セルフチェックは不一致になる）
{ const m = process.env.MID_RATES ? process.env.MID_RATES.split(',').map(Number) : [30, 32, 24, 10, 4]; CPU_RATES.mid = [['UR', m[4]], ['SSR', m[3]], ['SR', m[2]], ['R', m[1]], ['N', m[0]]]; }
if (STAGE) { const t = STAGES[STAGE]; CPU_RATES.hard = [['SEC', 0.5], ['UR', t.UR], ['SSR', t.SSR], ['SR', t.SR], ['R', t.R], ['N', t.N]]; }
const POOL = {};
const COMP_REWARD_IDS = ['bahamut', 'fafnir', 'azidahaka', 'typhon', 'revelation', 'soseiryu', 'behemoth', 'surtr', 'yog'];   // 2026-12-19：特別SEC3体（SPECIAL_SEC_IDS）も抽選外   // コンプ報酬6体はCPU・ガチャの抽選に出ない（本体 REWARD_ONLY_IDS）。※黄龍も本体では抽選外だが、このハーネスは従来から抽選に含めてきた（過去の測定値との連続性のため変えない）
DINOS.forEach(d => { if (COMP_REWARD_IDS.includes(d.id)) return; (POOL[d.rarity] = POOL[d.rarity] || []).push(d); });
// r1 専用の敵プール（本体 chRollCpu）：SEC（報酬6体・黄龍を含む）＋UR。特別シークレット3体は除外。rates は [['SEC',50],['UR',50]]
const SPECIAL_SEC = ['behemoth', 'surtr', 'yog'];
function rollDinoR1(exclude, rates) {
  for (let tries = 0; tries < 200; tries++) {
    const r = rollRarity(rates);
    const pool = DINOS.filter(d => d.rarity === r && !exclude[d.id] && !SPECIAL_SEC.includes(d.id));
    if (pool.length) return pool[Math.floor(rnd() * pool.length)];
  }
  throw new Error('r1 敵プールが空');
}
function rollDino(exclude, rates) {
  for (let tries = 0; tries < 200; tries++) {
    const r = rollRarity(rates);
    const pool = (POOL[r] || []).filter(d => !exclude[d.id]);
    if (pool.length) return pool[Math.floor(rnd() * pool.length)];
  }
  const rest = DINOS.filter(d => !exclude[d.id]);
  return rest[Math.floor(rnd() * rest.length)];
}

// ---------- 地形・スタミナ ----------
function affinityOf(dino) {
  const r = dino.rarity;
  if (r === 'SEC' && SEC_AFFINITY[dino.id]) { const sa = SEC_AFFINITY[dino.id]; const g = [sa.good, sa.good2]; if (sa.good3) g.push(sa.good3); return { goods: g, bads: sa.bad ? [sa.bad] : [], softBad: true }; }
  const a = AFFINITY[dino.type];
  if (!a) return { goods: [], bads: [], softBad: false };
  // レア度の階段（2026-12-15）：N・R=得意1苦手1／SR・SSR=得意2／UR・SEC=得意3。苦手は常に1つ（bad2は使わない）
  const goods = [a.good], bads = [a.bad];
  if (r === 'SR' || r === 'SSR' || r === 'UR' || r === 'SEC') goods.push(AFFINITY_EXTRA[dino.type]);
  if (r === 'UR' || r === 'SEC') goods.push(a.good3);
  return { goods, bads, softBad: r === 'SR' || r === 'SSR' || r === 'UR' || r === 'SEC' };
}
function terrainMult(dino, tid, asLight) {
  const t = TERRAINS[tid], a = affinityOf(dino);
  if (!t) return 1;
  if (dino.rarity === 'SEC' && SEC_SUPER[dino.id] === tid) return C.SUPER_GOOD_MULT;   // 超とくい（index.html の isSuperGood）
  const heavy = t.heavy && !asLight;
  if (a.goods.indexOf(t.fam) >= 0) return heavy ? C.HEAVY_GOOD_MULT : C.GOOD_MULT;
  if (a.bads.indexOf(t.fam) >= 0) {
    if (a.softBad) return heavy ? C.SR_HEAVY_BAD_MULT : C.SR_BAD_MULT;
    return heavy ? C.HEAVY_BAD_MULT : C.BAD_MULT;
  }
  return 1;
}
function powerAdjust(mult, power, heavy) {
  if (!heavy) return mult;
  const k = Math.min(1, power / 2000);
  if (mult < 1) return 1 - (1 - mult) * (1 - k);
  if (mult > 1) return mult + (mult - 1) * k;
  return mult;
}
function terrainMultP(dino, tid, power) {
  const t = TERRAINS[tid];
  if (dino.type === 'dragon') {
    let x = terrainMult(dino, tid, true);
    if (t && t.heavy) x = (x + terrainMult(dino, tid, false)) / 2;
    return x;
  }
  return powerAdjust(terrainMult(dino, tid), power, !!(t && t.heavy));
}
function staDrain(dino, tid, dist, dashing) {
  const t = TERRAINS[tid]; let k = 1;
  if (terrainMult(dino, tid) < 1) k *= C.STA_BAD_K;
  if (t && t.heavy) k *= C.STA_HEAVY_K;
  if (dashing) k *= C.STA_DASH_K;
  return C.STA_DRAIN * dist * k;
}
function staMult(ratio, guts) {
  if (ratio >= 0.5) return 1;
  const x = (0.5 - (ratio < 0 ? 0 : ratio)) / 0.5;
  const g = guts < 0 ? 0 : (guts > 1500 ? 1500 : guts);
  return (1 - (C.STA_DROP_MAX - C.STA_DROP_GUTS * g / 1500) * x) * (ratio <= 0 ? C.STA_EMPTY_MULT : 1);
}
function hurdleMult(dino) {
  if (C.HURDLE_GOOD.indexOf(dino.type) >= 0) return 1;
  if (C.HURDLE_BAD.indexOf(dino.type) >= 0) return C.HURDLE_MULT_BAD;
  return C.HURDLE_MULT_MID;
}
function slopeMult(power) {
  const p = power < 0 ? 0 : (power > 1500 ? 1500 : power);
  return Math.round((0.87 + 0.13 * (p / 1500)) * 1000) / 1000;
}
function gimMult(kind, dino, power) {
  if (kind === 'hurdle') return hurdleMult(dino);
  if (kind === 'slope') return slopeMult(power);
  return 1;
}
function segIndex(pos, n) { n = n || C.SEG_N; const i = Math.floor(pos * n); return i < 0 ? 0 : (i > n - 1 ? n - 1 : i); }   // n＝そのコースの区間数（本体 segN()。通常コースは6、adventure2 は8）


// 現実的な編成: ガチャを n 回引き（RATES、同種のかぶり→凸=min(10,回数-1)＝レベル+凸。2026-12-15 に旧かぶりbonusから置き換え）、手持ちから3体を選ぶ。
// pick='top': 実効4ステ合計（Lv・個体差・かぶり込み）が大きい順に3体（最強が先頭＝最初の走者）。pick='random': 手持ちの種から一様に3体（重複なし）
function gachaTeam(n, pick, lv, allow) {   // allow: 手持ちのうち使えるレア度（チャレンジの制限・UR/SEC編成用）。未指定なら従来どおり

  const own = {};
  for (let i = 0; i < n; i++) { const d = rollDino({}, null); own[d.id] = (own[d.id] || 0) + 1; }
  const list = Object.keys(own).map(id => {
    const d = DINO_BY_ID[id];
    const st = effStats(d, { lv: Math.min(C.LV_ABS_MAX, lv + Math.min(C.TOTSU_MAX, own[id] - 1)), roll: newRoll(d.rarity) });
    return { dino: d, st, total: st.speed + st.stamina + st.power + st.guts };
  });
  if (allow) { for (let q = list.length - 1; q >= 0; q--) if (!allow.includes(list[q].dino.rarity)) list.splice(q, 1); }
  if (allow && !list.length) return gachaTeam(n, pick, lv, allow);   // 2026-12-20：n連でallowのレア度が0体のレースは引き直す（従来はここで例外終了していた。クラッシュしていた場合だけ乱数が進む＝他の結果は不変）
  if (pick === 'top') list.sort((a, b) => b.total - a.total);
  else if (pick === 'top10rand') { list.sort((a, b) => b.total - a.total); const t10 = list.slice(0, 10); for (let k = t10.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); const t = t10[k]; t10[k] = t10[j]; t10[j] = t; } return t10.slice(0, 3); }
  else for (let k = list.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); const t = list[k]; list[k] = list[j]; list[j] = t; }
  return list.slice(0, 3);
}

// r1 用の固定編成（2026-12-19）：プレイヤー側は「全部持っている」前提で候補を直接並べる（ガチャ抽選は使わない）。個体差 roll はレースごとに抽選
// fx = { pool:['SEC'|'UR'..], lv, n(体数), mode:'adapt'|'top', course }。
//   'top'  : 実効4ステ合計（速さ+スタミナ+パワー+ガッツ）の大きい順に n 体（地形は見ない＝地形無対策）
//   'adapt': 本体「おまかせ編成」（autoPickParty）と同じ式。点数＝コースの地形適性の平均（terrainMultP）×強さ（(速さ×2+スタミナ+パワー+ガッツ)/5 ÷ 候補最大）。1体ずつ貪欲、同タイプは ×0.9 ずつ
const BASE_EXCL = ['bahamut', 'fafnir', 'azidahaka', 'typhon', 'kouryu', 'revelation', 'soseiryu', 'behemoth', 'surtr', 'yog'];   // fx.base＝通常シークレット12種だけ（コンプ報酬6体・黄龍・特別3体を除く）
function fixedTeam(fx) {
  const course = COURSES.find(c => c.id === fx.course);
  const cands = DINOS.filter(d => fx.pool.includes(d.rarity) && !(fx.base && BASE_EXCL.includes(d.id))).map(d => {
    const st = effStats(d, { lv: fx.lv, roll: newRoll(d.rarity) });
    let sum = 0; course.segs.forEach(tid => { sum += terrainMultP(d, tid, st.power); });
    return { dino: d, st, total: st.speed + st.stamina + st.power + st.guts, aff: sum / course.segs.length, pow: (st.speed * 2 + st.stamina + st.power + st.guts) / 5 };
  });
  if (process.env.SHOWTEAM && !fixedTeam._shown) { fixedTeam._shown = 1; console.log('[SHOWTEAM]'); }
  if (fx.mode === 'top') return cands.sort((a, b) => b.total - a.total).slice(0, fx.n);
  const maxPow = cands.reduce((m, c) => Math.max(m, c.pow), 1), picked = [], used = {};
  while (picked.length < fx.n && cands.length) {
    let best = -1, bs = -1;
    cands.forEach((c, i) => { const sc = c.aff * (c.pow / maxPow) * (used[c.dino.type] ? Math.pow(0.9, used[c.dino.type]) : 1); if (sc > bs + 1e-12) { bs = sc; best = i; } });
    const c = cands.splice(best, 1)[0]; picked.push(c); used[c.dino.type] = (used[c.dino.type] || 0) + 1;
  }
  if (process.env.SHOWTEAM && !fixedTeam._shown2) { fixedTeam._shown2 = 1; console.log('[SHOWTEAM adapt] ' + picked.map(c => c.dino.id + JSON.stringify([c.st.speed, c.st.stamina, c.st.power, c.st.guts]) + ' aff=' + c.aff.toFixed(3)).join(' / ')); }
  return picked;
}

// ---------- 1レース ----------
// my: { id, lv, bonus }、diffId、useDash。戻り値: { rank, coins, dashes }
function runRace(my, diffId, useDash, courseId, ch) {   // ch（チャレンジ）: { rates, bonus, other } を渡したときだけ CPU の抽選表・速さボーナス・他ステ加算を差し替える
  const diff = C.DIFFS[diffId];
  const list = COURSES.filter(c => c.diff === diffId && (!c.opt || (process.env.MIX && c.id !== 'sky')));
  const course = courseId ? COURSES.find(c => c.id === courseId) : list[Math.floor(rnd() * list.length)];   // courseId 指定時は乱数を消費しない
  const exclude = {}; const cpus = [];
  const fxTeam = my.fixed ? fixedTeam(my.fixed) : null;
  if (ch && ch.maxCpu) fxTeam.forEach(m => { exclude[m.dino.id] = true; });   // r1：プレイヤーのパーティ種とは重複させない（本体 partyEx）
  for (let i = 0; i < 3; i++) { const d = (ch && ch.maxCpu) ? rollDinoR1(exclude, ch.rates) : rollDino(exclude, ch ? ch.rates : CPU_RATES[diffId]); exclude[d.id] = true; cpus.push(d); }
  const myDino = (my.gacha || my.fixed) ? null : DINO_BY_ID[my.id];
  // チーム条件（my.team=3）: 同じ種を3体、各自の個体差を抽選（かぶり bonus・Lv は共通）。単体条件は従来どおり1回だけ抽選（乱数消費を変えない）
  const team = [];
  // 現実的な編成条件（my.gacha=引く回数、my.pick='top'|'random'）: ガチャを引いて手持ちを作り、強い順（実効4ステ合計）またはランダムで3体選ぶ。各自 Lv・個体差・かぶりbonus を持つ
  const gTeam = my.gacha ? gachaTeam(my.gacha, my.pick, my.lv, my.allow) : fxTeam;
  if (gTeam) { gTeam.forEach(m => team.push({ dino: m.dino, st: m.st, sta: m.st.stamina, gen: m.st.stamina })); }
  else if (my.team) for (let i = 0; i < my.team; i++) { const st = effStats(myDino, { lv: my.lv, roll: newRoll(myDino.rarity) }); team.push({ st, sta: st.stamina, gen: st.stamina }); }
  const myStats = team.length ? team[0].st : effStats(myDino, { lv: my.lv, roll: newRoll(myDino.rarity) });
  const runners = [{ dino: gTeam ? gTeam[0].dino : myDino, st: myStats, me: true }].concat(cpus.map(d => ({ dino: d, st: cpuStats(d, ch ? ch.bonus : diff.bonus, ch ? ch.other : 0, ch && ch.maxCpu ? C.LV_ABS_MAX : 0), me: false })));
  // レーン順シャッフル（実機と同じ乱数消費の形。結果には無関係）
  for (let k = runners.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); const tmp = runners[k]; runners[k] = runners[j]; runners[j] = tmp; }
  let meR = null;
  runners.forEach(r => {
    r.pos = 0; r.finishTime = null; r.bate = 0;
    r.factor = 0.8 + rnd() * 0.4; r.nextChange = 0.4;
    r.speed = r.st.speed; r.staMax = r.st.stamina; r.sta = r.staMax;
    if (r.me) meR = r;
  });
  let staMaxG = meR.st.stamina; let genki = staMaxG, dashBonus = 0, dashDecayAt = 0, dashes = 0, nextMash = 0;
  let cur = 0, swapReadyAt = 0, swaps = 0, batonUsed = false;
  let t = 0, finished = 0;
  const dt = C.DT;
  while (finished < runners.length - 1) {
    // ダッシュ規則（連打モデル）。useDash: false=押さない / true または 'opt'=最適（上限まで積んだら、減り始める直前にだけ押し足す）/ 'mash'=0.125秒ごと（秒8回）に押し続ける
    // 押せる条件はげんき>=DASH_COST かつ 走者のスタミナ残量割合>=DASH_STA_MIN(0.25、2026-12-12 追加。DSM=0 で従来)。押すと +DASH_STEP（上限 DASH_CAP）、DASH_HOLD 秒 押さないと DASH_DECAY 秒ごとに DASH_STEP ずつ減る
    while (dashBonus > 0 && t >= dashDecayAt) { dashBonus = Math.max(0, Math.round((dashBonus - C.DASH_STEP) * 1e6) / 1e6); dashDecayAt += C.DASH_DECAY; }
    if (useDash && meR.finishTime === null && genki >= C.DASH_COST && meR.sta / meR.staMax >= C.DASH_STA_MIN) {   // 走者のスタミナ残量が DASH_STA_MIN(25%)未満の間は押さない
      let press = false;
      if (useDash === 'mash') { if (t >= nextMash) { press = true; nextMash = t + 0.125; } }
      else press = dashBonus + C.DASH_STEP <= C.DASH_CAP + 1e-9 || t + dt >= dashDecayAt;
      if (press) { genki -= C.DASH_COST; dashBonus = Math.min(C.DASH_CAP, dashBonus + C.DASH_STEP); dashDecayAt = t + C.DASH_HOLD; dashes++; }
    }
    // 交代（チーム条件のみ）。規則: 走者のスタミナ残量が SWAP_TRIGGER(35%) 未満、かつ t>=swapReadyAt のとき、控えのうち残量割合が最大の子
    //   （同率なら番号の小さい方）へ交代。ただしその控えの残量割合が走者より大きいときだけ。休んでいる子のスタミナ/げんきは回復しない（実ゲーム通り）
    if (team.length > 1 && meR.finishTime === null && t >= swapReadyAt && meR.sta / meR.staMax < C.SWAP_TRIGGER) {
      let best = -1, bestRatio = -1;
      team.forEach((m, i) => { if (i !== cur) { const q = m.sta / m.st.stamina; if (q > bestRatio) { bestRatio = q; best = i; } } });
      if (best >= 0 && bestRatio > meR.sta / meR.staMax) {
        team[cur].sta = meR.sta; team[cur].gen = genki;
        cur = best; const m = team[cur];
        if (m.dino) meR.dino = m.dino;
        meR.st = m.st; meR.speed = m.st.speed; meR.staMax = m.st.stamina; meR.sta = m.sta;
        staMaxG = m.st.stamina; genki = m.gen;
        dashBonus = 0;   // ダッシュの積み上げは終わる（とくぎは本ハーネスでは未モデル）
        swapReadyAt = t + C.SWAP_CD; swaps++;
        if (!batonUsed) { batonUsed = true; genki = Math.min(staMaxG * C.CB_BATON_CAP, genki + staMaxG * C.CB_BATON_RATE); }   // バトンタッチ（最初の交代の1回だけ げんき+15%、1.15倍まで）
      }
    }
    const prevT = t; t += dt;
    genki = Math.max(genki, Math.min(staMaxG, genki + C.STAMINA_REGEN * dt));
    for (const r of runners) {
      if (r.finishTime !== null) continue;
      if (BATE && r.sta <= 0) r.bate += dt;   // BATE=1 のみ: この刻みの開始時点でスタミナ0（staMult の ratio<=0 と同じ判定）なら バテ時間に加算
      while (t >= r.nextChange) { r.factor = 0.8 + rnd() * 0.4; r.nextChange += 0.4; }
      let m = 1;
      if (r.me && dashBonus > 0) m = 1 + dashBonus;
      r.seg = segIndex(r.pos, course.segs.length);
      const tid = course.segs[r.seg];
      const cmult = terrainMultP(r.dino, tid, r.st.power);
      const gm = gimMult(course.gim[r.seg] || null, r.dino, r.st.power);
      const lenM = (ch && ch.len) || diff.len || 1;   // r1専用 len（本体 curLen）
      const v = r.speed * r.factor * cmult * gm * staMult(r.sta / r.staMax, r.st.guts) * m * C.TRACK_TIME_K / lenM;
      const np = r.pos + v * dt;
      const dd = (np >= 1 ? 1 : np) - r.pos;
      r.sta = Math.max(0, r.sta - staDrain(r.dino, tid, dd, m > 1) * lenM);
      if (np >= 1) { r.finishTime = prevT + (1 - r.pos) / v; r.pos = 1; finished++; } else r.pos = np;
    }
    if (t > 600) throw new Error('レースが終わらない');
  }
  const order = runners.slice().sort((a, b) => {
    const fa = a.finishTime === null ? Infinity : a.finishTime, fb = b.finishTime === null ? Infinity : b.finishTime;
    if (fa !== fb) return fa - fb;
    return b.pos - a.pos;
  });
  let rank = 1; order.forEach((r, i) => { if (r.me) rank = i + 1; });
  const res = { rank, coins: diff.prizes[rank - 1], dashes, swaps, time: meR.finishTime };
  if (BATE) {   // 時間ベース: プレイヤー側=バテ時間÷自分のゴール時間（走者が交代しても1つのレーン＝チームとして通算）、CPU側=各CPUの バテ時間÷ゴール時間 の平均
    // 分母=その走者の走行時間（ゴール済みならゴール時間、最下位でゴール前にレースが終わった走者は t＝レース終了時刻）。分子は最大でも分母まで
    const fr = (r) => { const T = r.finishTime === null ? t : r.finishTime; return Math.min(r.bate, T) / T; };
    res.bateMe = fr(meR);
    const cs = runners.filter(r => !r.me); res.bateCpu = cs.reduce((a, r) => a + fr(r), 0) / cs.length;
  }
  return res;
}

// 中央値の種: レア度ごとに、全種の星0基礎値（statBaseValues、個体差0・Lv補正なし）の「速さ」の中央値を求め、速さがそれに最も近い種を1種選ぶ（同差なら DINOS の並び順で先）
function medianDino(rarity) {
  const ds = DINOS.filter(d => d.rarity === rarity);
  const sp = ds.map(d => statBaseValues(d)[0]).sort((a, b) => a - b);
  const n = sp.length, med = n % 2 ? sp[(n - 1) / 2] : (sp[n / 2 - 1] + sp[n / 2]) / 2;
  let best = null, bd = Infinity;
  ds.forEach(d => { const x = Math.abs(statBaseValues(d)[0] - med); if (x < bd) { bd = x; best = d; } });
  return { dino: best, median: med, n };
}

function simulate(cond) {
  const dist = [0, 0, 0, 0]; let coins = 0, dashes = 0, swaps = 0, bateMe = 0, bateCpu = 0, bateAny = 0;
  for (let i = 0; i < RACES; i++) {
    const r = runRace(cond.my, cond.diff, cond.dash, cond.course, cond.ch);
    dist[r.rank - 1]++; coins += r.coins; dashes += r.dashes; swaps += r.swaps;
    if (BATE) { bateMe += r.bateMe; bateCpu += r.bateCpu; if (r.bateMe > 0) bateAny++; }
  }
  return { dist, winRate: dist[0] / RACES, avgCoins: coins / RACES, avgDashes: dashes / RACES, avgSwaps: swaps / RACES, bateMe: bateMe / RACES, bateCpu: bateCpu / RACES, bateAny: bateAny / RACES };
}

// ---------- セルフチェック（index.html のソース文字列から読み取って照合） ----------
function selfCheck() {
  const results = [];
  const check = (name, ok, detail) => results.push({ name, ok, detail });
  const num = (re) => { const m = SRC.match(re); return m ? Number(m[1]) : NaN; };
  const arr = (s) => s.split(',').map(x => Number(x.trim()));
  const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  // 対象3種の基礎値
  const expect = { giga: ['UR', 855, 685, 752, 798, 'bigCarn'], tyranno: ['UR', 919, 846, 863, 895, 'bigCarn'], troodon: ['SSR', 604, 416, 409, 487, 'smallCarn'], teleocrater: ['N', 585, 457, 456, 475, 'ornitho'] };
  for (const id of Object.keys(expect)) {
    const line = (SRC.match(new RegExp("\\{ id: '" + id + "',[^\\n]*\\}")) || [''])[0];
    const sp = Number((line.match(/speed: (\d+)/) || [])[1]);
    const ra = (line.match(/rarity: '(\w+)'/) || [])[1];
    const ty = (line.match(/type: '(\w+)'/) || [])[1];
    const st = (SRC.match(new RegExp('\\n    ' + id + ': \\[([^\\]]+)\\]')) || [])[1];
    const got = [ra, sp].concat(st ? arr(st) : [], [ty]);
    const d = DINO_BY_ID[id];
    const harness = [d.rarity, d.speed, d.stamina, d.power, d.guts, d.type];
    check('基礎値 ' + id, eq(got, expect[id]) && eq(harness, expect[id]), 'src=' + JSON.stringify(got) + ' harness=' + JSON.stringify(harness));
  }
  // 基礎値変換：旧帯の固定表・完全一致補正の表がソースと同じか／全種の星0基礎値がソースの実関数と一致するか／tクランプの存在
  const srcOld = vm.runInNewContext('(' + extractLiteral(/var STAT_OLD_BANDS = \{/, /\n  \};/, '{', '}') + ')');
  check('旧帯の固定表 STAT_OLD_BANDS', eq(srcOld, STAT_OLD_BANDS), '');
  const srcSpecial = vm.runInNewContext('(' + SRC.match(/var STAT_SPECIAL_BANDS = (\{[^}]*\});/)[1].replace(/;$/, '') + ')');
  check('専用帯 STAT_SPECIAL_BANDS（黄龍・コンプ報酬6体）', eq(srcSpecial, STAT_SPECIAL_BANDS), JSON.stringify(srcSpecial));
  const srcTie = vm.runInNewContext('(' + extractLiteral(/var STAT_TIE_RANK = \{/, /\n  \};/, '{', '}') + ')');
  check('完全一致補正 STAT_TIE_RANK', eq(srcTie, STAT_TIE_RANK) && num(/var STAT_TIE_STEP = ([0-9.]+)/) === STAT_TIE_STEP, Object.keys(srcTie).length + '種');
  check('式 tのクランプ(0〜1)', /Math\.min\(1, Math\.max\(0, \(raws\[k\] - o\.min\) \/ \(o\.max - o\.min\)\)\)/.test(SRC), '');
  {
    const a0 = SRC.indexOf('  var STAT_KEYS = ['), b0 = SRC.indexOf('  // ===== ほしあげの基礎値');
    const api = vm.runInNewContext(SRC.slice(a0, b0) + '\n;({ f: statBaseValues })', { DINOS: vm.runInNewContext('(' + dinosText + ')').map(d => { const s = STATS[d.id]; d.stamina = s[0]; d.power = s[1]; d.guts = s[2]; return d; }) });
    const fresh = vm.runInNewContext('(' + dinosText + ')'); fresh.forEach(d => { const s = STATS[d.id]; d.stamina = s[0]; d.power = s[1]; d.guts = s[2]; });
    const diff = fresh.filter(d => !eq(api.f(d), statBaseValues(DINO_BY_ID[d.id]))).map(d => d.id);
    check('全' + fresh.length + '種の星0基礎値（ハーネス＝本体の実関数）', diff.length === 0, diff.length ? '不一致: ' + diff.slice(0, 8).join(',') : '一致');
    const dup = {}; DINOS.forEach(d => { if (d.rarity !== 'SEC') { const k = d.rarity + ':' + statBaseValues(d).join('/'); (dup[k] = dup[k] || []).push(d.id); } });
    const ties = Object.keys(dup).filter(k => dup[k].length > 1);
    check('非SECの星0基礎値に完全一致なし', ties.length === 0, ties.map(k => dup[k].join('=')).join(' ; ') || 'なし');
  }
  // 難易度別: 賞金・CPU補正・コースの長さ倍率（現行の本体は otherBonus を廃止し len 形式）
  for (const k of ['easy', 'mid', 'hard']) {
    const m = SRC.match(new RegExp(k + ":\\s*\\{ id: '" + k + "',[^\\n]*?bonus: (\\d+),\\s*len: ([0-9.]+),\\s*prizes: \\[([^\\]]+)\\]"));
    const got = m ? [Number(m[1]), Number(m[2]), arr(m[3])] : null;
    check('難易度 ' + k + ' (bonus, len, 賞金)', !!got && got[0] === C.DIFFS[k].bonus && got[1] === C.DIFFS[k].len && eq(got[2], C.DIFFS[k].prizes), 'src=' + JSON.stringify(got) + ' harness=' + JSON.stringify([C.DIFFS[k].bonus, C.DIFFS[k].len, C.DIFFS[k].prizes]));
  }
  // 単純定数
  const consts = ['SEG_N', 'GOOD_MULT', 'BAD_MULT', 'HEAVY_GOOD_MULT', 'HEAVY_BAD_MULT', 'SR_BAD_MULT', 'SR_HEAVY_BAD_MULT',
    'DASH_STEP', 'DASH_CAP', 'DASH_HOLD', 'DASH_DECAY', 'DASH_MULT', 'DASH_TIME', 'DASH_COST', 'STAMINA_REGEN', 'STA_DRAIN', 'STA_BAD_K', 'STA_HEAVY_K', 'STA_DASH_K',
    'STA_DROP_MAX', 'STA_DROP_GUTS', 'STA_EMPTY_MULT', 'HURDLE_MULT_MID', 'HURDLE_MULT_BAD', 'LV_STEP', 'EXP_MAX_LV', 'TOTSU_MAX', 'LV_ABS_MAX'];
  for (const n of consts) {
    const v = num(new RegExp('\\b' + n + ' *= *([0-9.]+)'));
    check('定数 ' + n, v === C[n], 'src=' + v + ' harness=' + C[n]);
  }
  for (const [n, v] of [['CH_R1_BONUS', Number(process.env.CH1B || CH1B_DEFAULT)], ['CH_R1_LEN', Number(process.env.CH1L || CH1L_DEFAULT)], ['CH_R2_BONUS', Number(process.env.CH2B || 1040)]]) check('定数 ' + n + '（チャレンジ）', num(new RegExp('\\b' + n + ' *= *([0-9.]+)')) === v, 'src=' + num(new RegExp('\\b' + n + ' *= *([0-9.]+)')) + ' harness=' + v);
  { const m = SRC.match(/r1: \{ id: 'r1',[^\n]*\}/); const line = m ? m[0] : '';
    check('CH_RACES.r1（course=adventure2／len=CH_R1_LEN／rates SEC90・UR10／cpuMax）', /course: 'adventure2'/.test(line) && /len: CH_R1_LEN/.test(line) && /rates: \[ \{ r: 'SEC', p: 90 \}, \{ r: 'UR', p: 10 \} \]/.test(line) && /cpuMax: true/.test(line), line.slice(0, 120)); }
  check('r1 敵プール（特別SEC3体除外）', /d\.rarity === r && !exclude\[d\.id\] && !isSpecialSec\(d\.id\)/.test(SRC) && SPECIAL_SEC.join() === 'behemoth,surtr,yog' && SRC.includes("var SPECIAL_SEC_IDS = ['behemoth', 'surtr', 'yog']"), '');
  check('r1 敵個体（lv=LV_ABS_MAX・count=1+TOTSU_MAX）', /function makeCpuMaxOwned\(d\) \{ return \{ lv: LV_ABS_MAX, count: 1 \+ TOTSU_MAX, roll: newRoll\(d\.rarity\) \}; \}/.test(SRC), '');
  check('SEG_N のコース依存化（segN()=segs.length）', /function segN\(\) \{ return \(course && course\.segs && course\.segs\.length\) \|\| SEG_N; \}/.test(SRC) && !/[^a-zA-Z_]SEG_N - 1/.test(SRC.replace(/function segN[^\n]*/, '')), '');
  check('r1専用コースは抽選に入れない（coursesFor が only を除外）', /c\.diff === diffId && !c\.only/.test(SRC), '');
  const tk = SRC.match(/TRACK_TIME_K = 1 \/ (\d+)/);
  check('定数 TRACK_TIME_K', !!tk && 1 / Number(tk[1]) === C.TRACK_TIME_K, 'src=1/' + (tk && tk[1]));
  // 地形倍率・地形表・相性表・コース（ソースのリテラルを評価して比較）
  const lit = (name, open, close) => vm.runInNewContext('(' + extractLiteral(new RegExp('var ' + name + ' = ' + (open === '[' ? '\\[' : '\\{')), new RegExp('\\n  ' + (close === ']' ? '\\];' : '\\};')), open, close) + ')');
  const srcTerr = lit('TERRAINS', '{', '}');
  check('地形表 TERRAINS(系統・重さ)', Object.keys(TERRAINS).every(k => srcTerr[k] && srcTerr[k].fam === TERRAINS[k].fam && srcTerr[k].heavy === TERRAINS[k].heavy) && Object.keys(srcTerr).length === Object.keys(TERRAINS).length, Object.keys(srcTerr).length + '種');
  const srcAff = lit('AFFINITY', '{', '}');
  check('相性表 AFFINITY', eq(srcAff, AFFINITY), '');
  const srcX = lit('AFFINITY_EXTRA', '{', '}');
  const xo = {}; Object.keys(srcX).forEach(k => { xo[k] = srcX[k].good2; });
  check('相性表 AFFINITY_EXTRA', eq(xo, AFFINITY_EXTRA), '');
  const srcSecAff = lit('SEC_AFFINITY', '{', '}');
  check('SEC相性表 SEC_AFFINITY', eq(srcSecAff, SEC_AFFINITY), Object.keys(srcSecAff).length + '種');
  check('SEC超とくい SEC_SUPER', eq(lit('SEC_SUPER', '{', '}'), SEC_SUPER), '');
  check('定数 SUPER_GOOD_MULT', Number((SRC.match(/var SUPER_GOOD_MULT = ([0-9.]+)/) || [])[1]) === C.SUPER_GOOD_MULT, '');
  const srcCourses = lit('COURSES', '[', ']');
  check('コース表 COURSES(segs/gim/diff)', srcCourses.length === COURSES.length && srcCourses.every((c, i) => c.id === COURSES[i].id && eq(c.segs, COURSES[i].segs) && eq(c.gim, COURSES[i].gim) && c.diff === COURSES[i].diff && c.segs.length === (c.id === 'adventure2' ? 8 : C.SEG_N)), srcCourses.length + 'コース');
  const srcRoll = vm.runInNewContext('(' + (SRC.match(/var ROLL_SPEED = (\{[^}]*\})/) || ['', '{}'])[1] + ')');
  check('個体差 ROLL_SPEED', eq(srcRoll, C.ROLL_SPEED), '');
  const srcRates = vm.runInNewContext('(' + (SRC.match(/var RATES = (\[[^\n]*\]);/) || ['', '[]'])[1] + ')');
  check('抽選率 RATES', eq(srcRates.map(x => [x.r, x.p]), C.RATES), '');
  const hg = (SRC.match(/var HURDLE_GOOD = (\[[^\]]*\])/) || [])[1], hb = (SRC.match(/var HURDLE_BAD = (\[[^\]]*\])/) || [])[1];
  check('ハードル型 HURDLE_GOOD/BAD', eq(vm.runInNewContext(hg), C.HURDLE_GOOD) && eq(vm.runInNewContext(hb), C.HURDLE_BAD), '');
  // 計算式の存在確認（ソース中に同じ式があること）
  const formulas = [
    ['実効ステータス式', /base \+ \(o\.lv - 1\) \* LV_STEP \+ \(o\.roll \? o\.roll\[k\] : 0\);/],
    ['CPU補正（速さのみ）', /st\.speed \+= diffBonus;/],
    ['ドラゴン特例', /if \(dino\.type === 'dragon'\) \{\s*x = terrainMult\(dino, tid, true(?:, rar)?\);/],
    ['速度式', /r\.speed \* r\.factor \* r\.cmult \* gm \* staMult\(r\.sta \/ r\.staMax, r\.st\.guts\) \* m \* TRACK_TIME_K/],
    ['ダッシュ発動条件', /if \(stamina < DASH_COST\) return;/],
    ['ダッシュ積み上げ', /dashBonus = Math\.min\(DASH_CAP \* dk, dashBonus \+ DASH_STEP \* dk \* \(plus \? meRunner\.fx\.dashPlusK : 1\)\)/],
    ['ダッシュ速度', /m = 1 \+ dashBonus/],
    ['げんき回復', /stamina = Math\.max\(stamina, Math\.min\(staMax, stamina \+ STAMINA_REGEN \* cbx\.regen \* dt\)\)/],
    ['コイン付与', /state\.coins \+= prizes\[myRank - 1\]/],
    ['レース終了=3体ゴール', /finishedCount < runners\.length - 1/]
  ];
  const srcCpu = vm.runInNewContext('(' + (SRC.match(/var CPU_RATES = (\{[\s\S]*?\n  \});?/) || ['', '{}'])[1].replace(/\n  \}\)?;?$/, '\n  }') + ')');
  const exp = {}; Object.keys(CPU_RATES).forEach(k => { exp[k] = CPU_RATES[k].map(x => [x[0], x[1]]); });
  const got = {}; Object.keys(srcCpu).forEach(k => { got[k] = srcCpu[k].map(x => [x.r, x.p]); });
  check('CPU抽選率 CPU_RATES(STAGE=' + STAGE + ')', eq(got, exp), '');
  for (const [n, re] of formulas) check('式 ' + n, re.test(SRC), '');
  return results;
}

// ---------- 実行 ----------
function pad(s, n) { s = String(s); let w = 0; for (const ch of s) w += ch.charCodeAt(0) > 255 ? 2 : 1; return s + ' '.repeat(Math.max(0, n - w)); }
function row(cols, widths) { return '| ' + cols.map((c, i) => pad(c, widths[i])).join(' | ') + ' |'; }
function table(header, rows) {
  const widths = header.map((h, i) => Math.max(...[h].concat(rows.map(r => String(r[i]))).map(s => pad(s, 0).length + [...String(s)].filter(ch => ch.charCodeAt(0) > 255).length)));
  const lines = [row(header, widths), '|' + widths.map(w => '-'.repeat(w + 2)).join('|') + '|'];
  rows.forEach(r => lines.push(row(r, widths)));
  return lines.join('\n');
}

function main() {
  console.log('=== ダイノ・ダッシュ バランス測定ハーネス ===');
  console.log('index.html: ' + HTML_PATH + ' (' + Buffer.byteLength(SRC) + ' bytes, 読み取り専用)');
  console.log('乱数シード: ' + SEED + ' (mulberry32) / 各条件レース数: ' + RACES + ' / 時間刻み dt=1/60 秒');
  console.log('恐竜データ: ' + DINOS.length + '種 (' + Object.keys(POOL).map(r => r + ':' + POOL[r].length).join(' ') + ')');
  console.log('ダッシュ規則: 連打モデル（条件の dash: true=最適に押す）');
  console.log('\n--- 使用した定数 ---');
  console.log('レベル補正 +' + C.LV_STEP + '/Lv（EXP上限Lv' + C.EXP_MAX_LV + '＋凸' + C.TOTSU_MAX + '＝最大Lv' + C.LV_ABS_MAX + '。かぶり=凸+1=Lv+1。かぶりbonusは廃止）、個体差 速さ=' + JSON.stringify(C.ROLL_SPEED) + ' 他=-50..50');
  console.log('区間数=' + C.SEG_N + '、TRACK_TIME_K=1/38400、速度=speed*factor(0.8-1.2/0.4s)*地形*仕掛け*スタミナ*ダッシュ');
  console.log('地形: 得意 軽' + C.GOOD_MULT + '/重' + C.HEAVY_GOOD_MULT + '、苦手 軽' + C.BAD_MULT + '/重' + C.HEAVY_BAD_MULT + '、SR以上の苦手 軽' + C.SR_BAD_MULT + '/重' + C.SR_HEAVY_BAD_MULT + '、重い地形はパワー補正 k=min(1,power/2000)、ドラゴンは重い地形の影響を半分だけ受ける');
  console.log('仕掛け: hurdle 得意型1.0/苦手型' + C.HURDLE_MULT_BAD + '/他' + C.HURDLE_MULT_MID + '、slope 0.87+0.13*power/1500');
  console.log('スタミナ: 消費' + C.STA_DRAIN + '*距離*(苦手x' + C.STA_BAD_K + ' 重いx' + C.STA_HEAVY_K + ' ダッシュx' + C.STA_DASH_K + ')、50%未満で最大-' + C.STA_DROP_MAX + '(ガッツ1500で-' + (C.STA_DROP_MAX - C.STA_DROP_GUTS) + ')');
  console.log('ダッシュ（連打）: 1回+' + C.DASH_STEP + '（上限+' + C.DASH_CAP + '）、' + C.DASH_HOLD + '秒 無入力で' + C.DASH_DECAY + '秒ごとに-' + C.DASH_STEP + '、げんきコスト' + C.DASH_COST + '/回、げんき回復' + C.STAMINA_REGEN + '/秒（上限=スタミナ実効値）');
  console.log('難易度: ' + Object.keys(C.DIFFS).map(k => k + ' CPU速さ+' + C.DIFFS[k].bonus + ' 長さx' + C.DIFFS[k].len + ' 賞金' + JSON.stringify(C.DIFFS[k].prizes)).join(' / '));
  console.log('CPU: 3体、レア度抽選 ' + C.RATES.map(x => x[0] + x[1] + '%').join(' ') + ' → 同レア度から一様、Lv1・凸0・個体差抽選');

  console.log('\n--- セルフチェック（index.html のソース文字列と照合） ---');
  const sc = selfCheck();
  sc.forEach(r => console.log((r.ok ? 'OK  ' : 'NG  ') + r.name + (r.detail ? '  [' + r.detail + ']' : '')));
  const bad = sc.filter(r => !r.ok).length;
  console.log('セルフチェック結果: ' + (sc.length - bad) + '/' + sc.length + ' 一致' + (bad ? '（不一致あり！下の結果は信用しないこと）' : ''));

  const E = (id, lv) => ({ id, lv });
  const conds = [
    { key: 'A', label: '上級 SSR Lv1 ornithocheirus ダッシュなし', my: E('ornithocheirus', 1), diff: 'hard', dash: false },
    { key: 'B', label: '上級 UR Lv30 tyranno（最大育成＝EXP20＋凸10）ダッシュあり', my: E('tyranno', 30), diff: 'hard', dash: true },
    { key: 'B-Lv20', label: '上級 UR Lv20 tyranno（凸なしの育ち切り）ダッシュあり（参考）', my: E('tyranno', 20), diff: 'hard', dash: true },
    { key: 'C', label: '初級 N Lv1 teleocrater ダッシュあり', my: E('teleocrater', 1), diff: 'easy', dash: true },
    { key: 'D-初級', label: '初級 N Lv1 teleocrater ダッシュあり', my: E('teleocrater', 1), diff: 'easy', dash: true },
    { key: 'D-上級', label: '上級 N Lv1 teleocrater ダッシュあり', my: E('teleocrater', 1), diff: 'hard', dash: true },
    { key: 'E-初級', label: '初級 UR Lv1 giga ダッシュあり', my: E('giga', 1), diff: 'easy', dash: true },
    { key: 'E-上級', label: '上級 UR Lv1 giga ダッシュあり', my: E('giga', 1), diff: 'hard', dash: true }
  ];
  if (process.env.LADDER) ['dragon', 'phoenix', 'griffin', 'cerberus', 'kirin', 'jormungandr', 'hydra', 'fenrir', 'kraken', 'chimera', 'pegasus', 'bahamut', 'fafnir', 'azidahaka', 'typhon', 'kouryu', 'revelation', 'soseiryu'].forEach(id => conds.push({ key: 'LAD-' + id, label: '階段: 上級 SEC Lv10 ' + id + ' ダッシュあり', my: E(id, 10), diff: 'hard', dash: true }));   // LADDER=1 のときだけ追加（SEC15種の強さ階段。既定出力は不変）
  // 標準条件（3体チーム＋交代）。中央値の種は自動選択（ハードコードしない）
  const MED = {}; ['N', 'R', 'SR'].forEach(r => { MED[r] = medianDino(r); });
  console.log('\n--- 中央値の種（星0基礎値の速さの中央値に最も近い種） ---');
  Object.keys(MED).forEach(r => { const m = MED[r], b = statBaseValues(m.dino).map(x => Math.round(x)); console.log(r + ': ' + m.dino.id + ' (' + m.dino.name + ') 基礎値[速/ス/パ/ガ]=' + JSON.stringify(b) + ' 中央値(速さ)=' + m.median.toFixed(1) + ' 母数' + m.n + '種'); });
  console.log('交代規則: 走者のスタミナ残量<' + C.SWAP_TRIGGER * 100 + '%、かつ交代待ち(' + C.SWAP_CD + '秒)が明けたら、残量割合が最大の控え（走者より多い場合のみ）と交代。休み中は回復なし。最初の交代はバトンタッチ(げんき+15%)あり。ダッシュは毎回 opt 規則。とくぎ・コンボ・特性は未モデル');
  const T = (r, lv) => Object.assign(E(MED[r].dino.id, lv), { team: 3 });
  conds.push(
    { key: 'F', label: '初級 N中央値(' + MED.N.dino.id + ')x3 Lv1 交代+ダッシュ', my: T('N', 1), diff: 'easy', dash: true },
    { key: 'F-R', label: '初級 R中央値(' + MED.R.dino.id + ')x3 Lv1 交代+ダッシュ（参考）', my: T('R', 1), diff: 'easy', dash: true },
    { key: 'G', label: '初級 N中央値(' + MED.N.dino.id + ')x3 Lv10 交代+ダッシュ', my: T('N', 10), diff: 'easy', dash: true },
    { key: 'H', label: '中級 SR中央値(' + MED.SR.dino.id + ')x3 Lv1 交代+ダッシュ', my: T('SR', 1), diff: 'mid', dash: true }
,
    // 新コース sky（大空・かぜ系統）の追加測定。既存条件の番号・値には影響しない（sky は通常抽選に入らず course 指定のときだけ走る）
    { key: 'I-R', label: '中級 大空 yi x3 Lv1 交代+ダッシュ', my: Object.assign(E('yi', 1), { team: 3 }), diff: 'mid', dash: true, course: 'sky' },
    { key: 'I-SR', label: '中級 大空 styraco x3 Lv1 交代+ダッシュ', my: Object.assign(E('styraco', 1), { team: 3 }), diff: 'mid', dash: true, course: 'sky' },
    // 現実的な編成（2026-12 追加・今後の標準）: ガチャ200回→強い順3体(top)／ランダム3体(rnd)、Lv1、交代+ダッシュ。初級・中級・上級
    { key: 'R-強-初級', label: '初級 ガチャ200回→強い順3体 Lv1 交代+ダッシュ', my: { gacha: 200, pick: 'top', lv: 1 }, diff: 'easy', dash: true },
    { key: 'R-強-中級', label: '中級 ガチャ200回→強い順3体 Lv1 交代+ダッシュ', my: { gacha: 200, pick: 'top', lv: 1 }, diff: 'mid', dash: true },
    { key: 'R-強-上級', label: '上級 ガチャ200回→強い順3体 Lv1 交代+ダッシュ', my: { gacha: 200, pick: 'top', lv: 1 }, diff: 'hard', dash: true },
    { key: 'R-乱-初級', label: '初級 ガチャ200回→ランダム3体 Lv1 交代+ダッシュ', my: { gacha: 200, pick: 'random', lv: 1 }, diff: 'easy', dash: true },
    { key: 'R-乱-中級', label: '中級 ガチャ200回→ランダム3体 Lv1 交代+ダッシュ', my: { gacha: 200, pick: 'random', lv: 1 }, diff: 'mid', dash: true },
    { key: 'R-乱-上級', label: '上級 ガチャ200回→ランダム3体 Lv1 交代+ダッシュ', my: { gacha: 200, pick: 'random', lv: 1 }, diff: 'hard', dash: true },
    { key: 'R-中-初級', label: '初級 ガチャ200回→上位10体からランダム3体 Lv1 交代+ダッシュ', my: { gacha: 200, pick: 'top10rand', lv: 1 }, diff: 'easy', dash: true },
    { key: 'R-中-中級', label: '中級 ガチャ200回→上位10体からランダム3体 Lv1 交代+ダッシュ', my: { gacha: 200, pick: 'top10rand', lv: 1 }, diff: 'mid', dash: true },
    { key: 'A-Lv20', label: '上級 SSR Lv20 ornithocheirus ダッシュなし（参考・新）', my: E('ornithocheirus', 20), diff: 'hard', dash: false },
    { key: 'A-Lv30', label: '上級 SSR Lv30 ornithocheirus ダッシュなし（参考・新）', my: E('ornithocheirus', 30), diff: 'hard', dash: false },
    { key: 'C-Lv20', label: '初級 N Lv20 teleocrater ダッシュあり（参考・新）', my: E('teleocrater', 20), diff: 'easy', dash: true },
    { key: 'C-Lv30', label: '初級 N Lv30 teleocrater ダッシュあり（参考・新）', my: E('teleocrater', 30), diff: 'easy', dash: true },
    { key: 'R-強-上級-Lv30', label: '上級 ガチャ200回→強い順3体 Lv30（Lv+凸の上限30。参考・新）', my: { gacha: 200, pick: 'top', lv: 30 }, diff: 'hard', dash: true },
    { key: 'R-中-上級-Lv30', label: '上級 ガチャ200回→上位10体からランダム3体 Lv30（参考・新）', my: { gacha: 200, pick: 'top10rand', lv: 30 }, diff: 'hard', dash: true },
    { key: 'R-中-上級', label: '上級 ガチャ200回→上位10体からランダム3体 Lv1 交代+ダッシュ', my: { gacha: 200, pick: 'top10rand', lv: 1 }, diff: 'hard', dash: true }
  );

  // ===== チャレンジレース（2026-12-19 第C段）：CPU の抽選表・速さボーナスを CH_* で差し替え、コースを固定。既存条件の乱数・値には影響しない（ch 指定の条件だけが通る） =====
  // 値は index.html の CH_R1_BONUS / CH_R2_BONUS（セルフチェックで一致確認）。CH1B/CH2B/CH1O（環境変数）で候補を試せる（その間セルフチェックは不一致になる）
  const CH1 = { rates: [['UR', 40], ['SSR', 60]], bonus: 1300, other: Number(process.env.CH1O || 0) };   // 旧r1モデル（〜2026-12-19 再設計前。Lv1＋速さ+1300、大冒険6区間・上級len1.3）。「参考：現行最大」比較のため固定値のまま残す
  // 新r1モデル（2026-12-19 超むずい再設計）：CPU＝SEC/UR 最大個体（Lv30）、コース adventure2（8区間）、専用 len。値は index.html の CH_R1_BONUS／CH_R1_LEN（セルフチェックで一致確認）。CH1B／CH1L／CH1S（SEC比率%）で候補を試せる（その間セルフチェックは不一致になる）
  const CH1S = Number(process.env.CH1S || 90);
  const CH1N = { rates: [['SEC', CH1S], ['UR', 100 - CH1S]], bonus: Number(process.env.CH1B || CH1B_DEFAULT), other: 0, len: Number(process.env.CH1L || CH1L_DEFAULT), maxCpu: true };
  const CH2 = { rates: [['SR', 30], ['R', 40], ['N', 30]], bonus: Number(process.env.CH2B || 1040), other: 0 };
  const G = (pick, lv, allow, n) => ({ gacha: n, pick, lv, allow });
  const UR_SEC = ['UR', 'SEC'], HI = ['SSR', 'UR', 'SEC'], LOW = ['N', 'R', 'SR'];
  conds.push(
    { key: 'CH1-よく育Lv20', label: 'チャレンジ1 大冒険 UR/SEC 最上位3体 Lv20（よく育てた）', my: G('top', 20, UR_SEC, 600), diff: 'hard', dash: true, course: 'adventure', ch: CH1 },
    { key: 'CH1-よく育Lv25', label: 'チャレンジ1 大冒険 UR/SEC 最上位3体 Lv25（よく育てた）', my: G('top', 25, UR_SEC, 600), diff: 'hard', dash: true, course: 'adventure', ch: CH1 },
    { key: 'CH1-最大', label: 'チャレンジ1 大冒険 UR/SEC 最上位3体 全員Lv30（最大育成）交代+ダッシュ', my: G('top', 30, UR_SEC, 600), diff: 'hard', dash: true, course: 'adventure', ch: CH1 },
    { key: 'CH1-乱Lv25', label: 'チャレンジ1 大冒険 UR/SEC 上位10体からランダム3体 Lv25（参考）', my: G('top10rand', 25, UR_SEC, 600), diff: 'hard', dash: true, course: 'adventure', ch: CH1 },
    { key: 'CH1-乱Lv20', label: 'チャレンジ1 大冒険 UR/SEC 上位10体からランダム3体 Lv20（参考）', my: G('top10rand', 20, UR_SEC, 600), diff: 'hard', dash: true, course: 'adventure', ch: CH1 },
    { key: 'CH1-乱Lv30', label: 'チャレンジ1 大冒険 UR/SEC 上位10体からランダム3体 Lv30（参考）', my: G('top10rand', 30, UR_SEC, 600), diff: 'hard', dash: true, course: 'adventure', ch: CH1 },
    { key: 'CH1-無育成', label: 'チャレンジ1 大冒険 SSR/UR/SEC 最上位3体 Lv1（育てていない高レア）', my: G('top', 1, HI, 600), diff: 'hard', dash: true, course: 'adventure', ch: CH1 },
    { key: 'CH1-低', label: 'チャレンジ1 大冒険 N/R/SR 最上位3体 Lv1（低レア中心）', my: G('top', 1, LOW, 200), diff: 'hard', dash: true, course: 'adventure', ch: CH1 },
    // ---- 新r1（超むずい）。プレイヤー側は候補を直接並べる固定編成（fixedTeam）。定義は fixedTeam の注釈と成果物ログを参照 ----
    { key: 'CH1B-想定解', label: '新r1 通常SEC12種から3体 Lv30・地形適応・交代+ダッシュ（報酬SEC・黄龍なし）', my: { fixed: { pool: ['SEC'], base: true, lv: 30, n: 3, mode: 'adapt', course: 'adventure2' } }, diff: 'hard', dash: true, course: 'adventure2', ch: CH1N },
    { key: 'CH1B-2体', label: '新r1 通常SEC12種から2体のみ', my: { fixed: { pool: ['SEC'], base: true, lv: 30, n: 2, mode: 'adapt', course: 'adventure2' } }, diff: 'hard', dash: true, course: 'adventure2', ch: CH1N },
    { key: 'CH1B-無対策', label: '新r1 UR+通常SEC 総合力上位3体 Lv30（地形無視）', my: { fixed: { pool: ['UR', 'SEC'], base: true, lv: 30, n: 3, mode: 'top', course: 'adventure2' } }, diff: 'hard', dash: true, course: 'adventure2', ch: CH1N },
    { key: 'CH1B-Lv25', label: '新r1 UR+通常SEC 地形適応3体 Lv25', my: { fixed: { pool: ['UR', 'SEC'], base: true, lv: 25, n: 3, mode: 'adapt', course: 'adventure2' } }, diff: 'hard', dash: true, course: 'adventure2', ch: CH1N },
    { key: 'CH1N-想定解', label: '新r1 SEC3体 Lv30・地形適応編成(おまかせ式)・交代+ダッシュ【想定解】', my: { fixed: { pool: ['SEC'], lv: 30, n: 3, mode: 'adapt', course: 'adventure2' } }, diff: 'hard', dash: true, course: 'adventure2', ch: CH1N },
    { key: 'CH1N-2体', label: '新r1 想定解のうち2体だけで交代運用（3体目なし）', my: { fixed: { pool: ['SEC'], lv: 30, n: 2, mode: 'adapt', course: 'adventure2' } }, diff: 'hard', dash: true, course: 'adventure2', ch: CH1N },
    { key: 'CH1N-無対策', label: '新r1 UR/SEC 総合力上位3体 Lv30・地形は見ない・交代+ダッシュ', my: { fixed: { pool: ['UR', 'SEC'], lv: 30, n: 3, mode: 'top', course: 'adventure2' } }, diff: 'hard', dash: true, course: 'adventure2', ch: CH1N },
    { key: 'CH1N-Lv25', label: '新r1 UR/SEC 地形適応3体 Lv25（よく育てた）', my: { fixed: { pool: ['UR', 'SEC'], lv: 25, n: 3, mode: 'adapt', course: 'adventure2' } }, diff: 'hard', dash: true, course: 'adventure2', ch: CH1N },
    { key: 'CH1N-Lv25無対策', label: '新r1 UR/SEC 総合力上位3体 Lv25（参考）', my: { fixed: { pool: ['UR', 'SEC'], lv: 25, n: 3, mode: 'top', course: 'adventure2' } }, diff: 'hard', dash: true, course: 'adventure2', ch: CH1N },
    { key: 'CH1N-Lv20', label: '新r1 UR/SEC 地形適応3体 Lv20（参考）', my: { fixed: { pool: ['UR', 'SEC'], lv: 20, n: 3, mode: 'adapt', course: 'adventure2' } }, diff: 'hard', dash: true, course: 'adventure2', ch: CH1N },
    { key: 'CH1N-想定解ダッシュなし', label: '新r1 想定解でダッシュを使わない（参考）', my: { fixed: { pool: ['SEC'], lv: 30, n: 3, mode: 'adapt', course: 'adventure2' } }, diff: 'hard', dash: false, course: 'adventure2', ch: CH1N },
    { key: 'CH2-最大', label: 'チャレンジ2 荒野 N/R/SR 最上位3体 Lv30（育て切り）交代+ダッシュ', my: G('top', 30, LOW, 200), diff: 'mid', dash: true, course: 'badland', ch: CH2 },
    { key: 'CH2-Lv10top', label: 'チャレンジ2 荒野 N/R/SR 最上位3体 Lv10（参考）', my: G('top', 10, LOW, 200), diff: 'mid', dash: true, course: 'badland', ch: CH2 },
    { key: 'CH2-Lv10', label: 'チャレンジ2 荒野 N/R/SR 上位10体からランダム3体 Lv10（中途半端）', my: G('top10rand', 10, LOW, 200), diff: 'mid', dash: true, course: 'badland', ch: CH2 },
    { key: 'CH2-Lv1', label: 'チャレンジ2 荒野 N/R/SR 最上位3体 Lv1（無育成）', my: G('top', 1, LOW, 200), diff: 'mid', dash: true, course: 'badland', ch: CH2 },
    { key: 'CH2-Lv1乱', label: 'チャレンジ2 荒野 N/R/SR ランダム3体 Lv1（無育成・参考）', my: G('random', 1, LOW, 200), diff: 'mid', dash: true, course: 'badland', ch: CH2 }
  );
  const out = [];
  const ONLY = process.env.ONLY ? new RegExp(process.env.ONLY) : null;   // 測定を絞る用（例 ONLY='^(H|R-.*-中級)$'）。未指定なら全条件
  for (const c of conds) {
    if (ONLY && !ONLY.test(c.key)) continue;
    rnd = mulberry32(SEED);   // 条件ごとに同じシードから開始（各条件が独立に再現可能）
    out.push({ c, r: simulate(c) });
  }
  console.log('\n--- 全条件の結果（各' + RACES + 'レース、seed=' + SEED + '、条件ごとにseedから再スタート） ---');
  const pct = (n) => (n / RACES * 100).toFixed(1) + '%';
  console.log(table(['条件', '内容', '勝率', '1位', '2位', '3位', '4位', '平均コイン', '平均ダッシュ回数', '平均交代回数'],
    out.map(({ c, r }) => [c.key, c.label, (r.winRate * 100).toFixed(1) + '%', pct(r.dist[0]), pct(r.dist[1]), pct(r.dist[2]), pct(r.dist[3]), r.avgCoins.toFixed(1), r.avgDashes.toFixed(2), (c.my.team || c.my.fixed) ? r.avgSwaps.toFixed(2) : '-'])));
  if (BATE) {
    console.log('\n--- バテ時間の割合（時間ベース、スタミナ0で走っていた時間÷その走者の走行時間（ゴール前にレースが終わった最下位走者は終了時刻まで）、' + RACES + 'レース平均） ---');
    console.log('STA_EMPTY_MULT=' + C.STA_EMPTY_MULT + '、DASH_STA_MIN=' + C.DASH_STA_MIN + '。プレイヤー=自分のレーン（交代しても通算）、CPU=相手3体の平均。バテあり率=プレイヤーが1回でもバテたレースの割合');
    console.log(table(['条件', '難易度', 'プレイヤー', 'CPU', 'バテあり率'],
      out.map(({ c, r }) => [c.key, c.diff, (r.bateMe * 100).toFixed(1) + '%', (r.bateCpu * 100).toFixed(1) + '%', (r.bateAny * 100).toFixed(1) + '%'])));
  }
  console.log('\n順位分布（人数）: ' + out.map(({ c, r }) => c.key + '=' + JSON.stringify(r.dist)).join('  '));
  console.log('標準誤差の目安: 勝率±約' + (Math.sqrt(0.25 / RACES) * 100).toFixed(1) + 'pt（最大、1σ）');
  if (bad) process.exitCode = 1;
}
main();
