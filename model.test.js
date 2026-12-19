const model = require('./model.js');
const assert = require('node:assert/strict');
const near = (a,b) => assert.ok(Math.abs(a-b) < 1e-10);
const results = model.presets.map(([, p]) => model.run(p));
const [erased, matched, crossing] = results;
for (let t=0; t<=15; t++) {
  near(matched.lines[0][1][t], matched.lines[1][1][t]);
  near(matched.lines[0][1][t], 25 + 75 * .81 ** t);
  near(erased.lines[0][1][t] - 25, .5 * (matched.lines[0][1][t] - 25));
  near(erased.lines[1][1][t], matched.lines[1][1][t]);
}
assert.ok(crossing.lines[0][1][2] < crossing.lines[1][1][2]);
assert.ok(crossing.lines[0][1][3] > crossing.lines[1][1][3]);
assert.equal(model.run([0, 30, 25, 100]).metrics[0][1], '25.00%');
assert.equal(model.run([0, 30, 25, 0]).metrics[1][1], '100.00%');
assert.equal(model.run([15, 0, 0, 0]).metrics[0][1], '100.00%');
for (const d of [0,5,15]) for (const s of [0,19,30]) for (const r of [0,10,25]) for (const e of [0,50,100]) {
  const x = model.run([d,s,r,e]);
  for (const [, ys] of x.lines) for (const y of ys) assert.ok(y>=25 && y<=100);
  near(x.lines[0][1][d], 25+75*(1-e/100)*(1-s/100)**d);
  near(x.lines[1][1][d], 25+75*((1-r/100)**2)**d);
}
console.log('Memory mechanisms, erasure, crossover and boundary tests passed.');
