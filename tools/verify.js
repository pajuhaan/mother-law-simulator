// node tools/verify.js [size] [seed] [T] : same run as the paper, printed at full precision
const { makeEngine, pairMap, readout, twoClouds } = require('../src/engine.js'), C = require('../src/constants.json');
const M = +process.argv[2] || 81, seed = process.argv[3] || 'pair', T = +process.argv[4] || 32, e = makeEngine(M); e.prepare(seed);
let last = null, rates = [], t0 = Date.now(), E0, dE = 0, dN = 0; const tr = [];
for (let i = 0; i <= 4 * T; i++) { const q = e.probe(), f = e.field(); if (!i) E0 = q.E; dE = Math.max(dE, Math.abs(q.E + q.out - E0)); dN = Math.max(dN, Math.abs(q.N - 1)); tr.push([q.t, q.E, q.out, q.R, q.P, q.res]);
  if (last) { let a = 0, b = 0, m = M * M; for (const o of [0, 2 * m]) for (let p = o; p < o + m; p++) { a += last[p] * f[p] + last[m + p] * f[m + p]; b += last[p] * f[m + p] - last[m + p] * f[p]; } rates.push(-4 * Math.atan2(b, a)); }
  last = f; if (i < 4 * T) for (let k = 0; k < e.sub; k++) e.step(); }
const sec = (Date.now() - t0) / 1000, w = rates.slice(-21), om = w.reduce((a, b) => a + b, 0) / w.length, pm = pairMap(last, M), r = readout(pm.h, om, C), z = tr[tr.length - 1];
const out = { M, seed, T, sec, E0, E1: tr[1][1], dE, dN, R: z[3], eps_rot: z[5], one_minus_omega: 1 - om, inv: r.inv, ae: r.ae, m: r.m, eV: r.eV, mom: pm.mom, two: twoClouds(pm, r, [2, 4, 8, 128, 4096]).map(o => [o.L, o.iF, o.iM, o.iY]) };
console.log(JSON.stringify(out, null, 1));
