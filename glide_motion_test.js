// レース用の描画命令をスプライト座標で記録し、デモの式と比較する。
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('index.html', 'utf8');
const proposals = require('./parts-proposals.json');
function canvas() {
  let ops = [], saved;
  const draws = [];
  return { draws, getContext: () => ({
    setTransform() {},
    save() { saved = ops.slice(); },
    restore() { ops = saved; },
    translate(x, y) { ops.push(x, y); },
    rotate(angle) { ops.push(angle); },
    drawImage(file, x, y) { draws.push({file, values: [...ops, x, y]}); }
  }) };
}
const ctx = {
  CV_PAD: {x:0,y:0}, dinoViewBox: () => ({w:120,h:100,x:0,y:0}),
  spriteDispSize: (_, a) => a, spriteGlowCol: () => null,
  cvMakeCanvas: canvas, cvBakeImg: file => file,
  spriteLoadAll: async id => [id+'.png', ...(ctx.SPRITE_ART[id].parts || []).map(p => p.file)]
};
vm.runInNewContext(html.slice(html.indexOf('var SPRITE_ART ='), html.indexOf('var spriteFailed =')) +
  html.slice(html.indexOf('function cvRotatePart('), html.indexOf('function createRaceCanvas(')), ctx);
async function test() {
  assert.deepEqual(Object.keys(proposals).sort(), ['microrap','mosasaurus','plesiosaurus','pteranodon']);
  for (const [id, rig] of Object.entries(proposals)) {
    ctx.SPRITE_ART[id] = rig;
    const {body} = await ctx.cvRasterSpriteArt({id}, false, 120, 100, 1);
    assert.equal(body.length, 24);
    body.forEach(({draws}, k) => {
      const t = k * Math.PI / 12;
      const shift = id === 'mosasaurus' ? [2*Math.sin(t),0] : [0,(id === 'pteranodon' ? 4 : 2)*Math.cos(t)];
      assert.deepEqual(draws.map(d => d.file), rig.parts.map(p => p.file));
      draws.forEach(({file,values}, i) => {
        const p = rig.parts[i], expected = [...shift];
        for (const joint of [rig.parts.find(q => q.file === p.parent), p]) {
          if (!joint?.pivot) continue;
          const [x,y] = joint.pivot;
          expected.push(x,y,joint.swing*Math.sin(t+joint.phase)*Math.PI/180,-x,-y);
        }
        expected.push(...(p.box || [0,0]).slice(0,2));
        assert.equal(values.length, expected.length);
        values.forEach((v,j) => assert(Math.abs(v-expected[j]) < 1e-10, file+' frame '+k));
      });
    });
  }
  // 移動指定のない既存提案では、胴体は原点のまま。
  ctx.SPRITE_ART.sample = {...proposals.pteranodon, bodyShift:undefined};
  const stationary = await ctx.cvRasterSpriteArt({id:'sample'}, false, 120, 100, 1);
  for (const frame of stationary.body) {
    assert.deepEqual(frame.draws.find(d => d.file === 'pteranodon-body.png').values, [0,0]);
  }
  for (const patch of [{motion:null},{parts:[]},{parts:undefined}]) {
    ctx.SPRITE_ART.sample = {...proposals.pteranodon,...patch};
    const set = await ctx.cvRasterSpriteArt({id:'sample'}, false, 120, 100, 1);
    assert.deepEqual(set.body[6].draws, [{file:'sample.png', values:[84,33.5,Math.PI/90,-84,-33.5,0,0]}]);
  }
}
test().then(() => console.log('glide motion OK'));
