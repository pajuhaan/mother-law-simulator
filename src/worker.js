// Two roles in two threads: 'sim' integrates the field, 'read' applies the observation rules to each stored state.
let e, kind = 'free', gen = 0, busy = false, base = 0, idx = 0, last = null, nq = 0, Tend = 32;
function snap(q) {
  if (kind === 'joint') { const o = e.snap(MJ, 5.6); delete o.dx; postMessage({ k: 'snap', gen, q, ...o, cx: 0, cy: 0, a: [0, 0, 1], res: Math.sqrt(o.P) }, [o.F.buffer, o.w.buffer]); return; }
  const p = e.probe(), F = e.field(), w = e.waveField(), o = { k: 'snap', gen, q, ...p, F, w }, t = [F.buffer, w.buffer]; if (kind === 'link') { o.F2 = e.field2(); o.w2 = e.wave2(); t.push(o.F2.buffer, o.w2.buffer); } postMessage(o, t); }
let MJ = 53;
const target = i => { const fine = 5 * 4 * 8; return i <= fine ? Math.round(i * e.sub / 5) : (fine / 5 + i - fine) * e.sub; }, isQ = i => i > 160 || i % 5 === 0;
function work(g) { if (g !== gen) return; const t0 = performance.now(); while (performance.now() - t0 < 30) { if (e.st.t >= Tend - 1e-9) { busy = false; postMessage({ k: 'done', gen }); return; } e.step(); if (e.st.steps === target(idx + 1)) { idx++; snap(isQ(idx)); } } setTimeout(work, 0, g); }
onmessage = ({ data: m }) => {
  if (m.k === 'start') { gen = m.gen; const s = m.seed; kind = m.kind;
    if (kind === 'joint') { MJ = m.M; const j = makeJoint(C.joint, 32, 6); j.start(+s[5]); let n = 0; e = { sub: Math.round(.25 / j.dt), snap: j.snap, st: { get t() { return j.t; }, get steps() { return n; } }, step() { j.step(); n++; } }; }
    else if (kind === 'carried') e = makeCarried(m.M, 1);
    else if (kind === 'link') e = makeLink(m.M, s === 'linkS' ? 'pair' : 'weak', s === 'link-' ? -1 : 1, .04);
    else { e = makeEngine(m.M); e.prepare(s); } }
  if (m.k === 'kick') { gen = m.gen; e.load(m.F, m.t, m.out); e.kick(m.x, m.y, m.amp); }
  if (m.k === 'more') { Tend = m.T; if (busy) return; }
  if (m.k !== 'read') { if (m.k !== 'more') { idx = 0; Tend = m.T; snap(true); } busy = true; work(gen); return; }
  if (m.gen !== gen) { gen = m.gen; last = null; nq = 0; }
  const M = m.M, pm = pairMap(m.F, M), img = projected(pm, 129, 1.48, .115); let rate = NaN;
  if (m.q) { if (last) { let a = 0, b = 0, s = M * M; const f = m.F; for (const o of [0, 2 * s]) for (let p = o; p < o + s; p++) { a += last[p] * f[p] + last[s + p] * f[s + p]; b += last[p] * f[s + p] - last[s + p] * f[p]; } rate = -4 * Math.atan2(b, a); } last = m.F; }
  const two = m.kind === 'free' && m.q && nq++ % 4 === 0 ? twoClouds(pm, readout(pm.h, 1, C), [2, 4, 8, 32, 128, 512, 4096]) : null;
  postMessage({ k: 'read', gen: m.gen, id: m.id, h: pm.h, mom: pm.mom, img, rate, two }, [img.buffer]);
};
