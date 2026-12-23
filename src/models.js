// ---- Further dynamics of the paper. Loaded after engine.js ----
// 1. Cloud coupled to its own response (Sec. "joint-cloud"): radial cloud, pair (u,v), rotor (s0,ps), two memories (y,k).
const ZC = (150 * Math.PI ** 2 - 8 * Math.PI ** 4 - 315) / (360 * Math.PI ** 8);
function solveN(A, b, n) { for (let i = 0; i < n; i++) { let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r; [A[i], A[p]] = [A[p], A[i]];[b[i], b[p]] = [b[p], b[i]]; for (let r = i + 1; r < n; r++) { const q = A[r][i] / A[i][i]; if (q) { for (let c = i; c < n; c++) A[r][c] -= q * A[i][c]; b[r] -= q * b[i]; } } } for (let i = n - 1; i >= 0; i--) { for (let c = i + 1; c < n; c++) b[i] -= A[i][c] * b[c]; b[i] /= A[i][i]; } return b; }
const laguerre = (J, x) => { const o = [1, 1 - x]; for (let j = 1; j < J; j++) o.push(((2 * j + 1 - x) * o[j] - j * o[j - 1]) / (j + 1)); return o.slice(0, J + 1); };
function makeJoint(C, n, J) {
  n = n || 41; J = J || 6; const L = 7, h = 2 * L / (n - 1), m = n * n; let P = 1; while (P < 2 * n - 1) P *= 2;
  const Q = P * P, go = fftPlan(P), nx = 2 * J, D = nx + 10, bas = Array.from({ length: J + 1 }, () => new Float64Array(m));
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const r2 = (i * h - L) ** 2 + (j * h - L) ** 2, l = laguerre(J, r2), g = Math.exp(-r2 / 2) * h / Math.sqrt(Math.PI); for (let q = 0; q <= J; q++) bas[q][j * n + i] = l[q] * g; }
  const Z = () => new Float64Array(Q), a = Z(), b = Z(), gr = Z(), gi = Z(), rr = Z(), ri = Z(), c = Z(), d = Z(), amp = new Float64Array(m), g = new Float64Array(m), fr = new Float64Array(m), fi = new Float64Array(m), fb = new Float64Array(m);
  const da = Array.from({ length: nx }, () => new Float64Array(m)), Bm = new Float64Array(27), mo = new Float64Array(27);
  const tri = (c, s) => c.map((v, j) => (1 + 2 * j) * v + s * ((j ? j * c[j - 1] : 0) + (j < J ? (j + 1) * c[j + 1] : 0)));
  const mirror = (i) => { const x = i % P, y = (i - x) / P; return ((P - y) % P) * P + (P - x) % P; }, mir = new Uint32Array(Q); for (let i = 0; i < Q; i++) mir[i] = mirror(i);
  let info = {};
  function wave(x) {
    let s = 0; for (let i = 0; i < nx; i++) s += x[i] * x[i]; const c0 = Math.sqrt(1 - s), re = [c0], im = [0]; for (let j = 0; j < J; j++) { re.push(x[j]); im.push(x[J + j]); }
    let A2 = 0; for (let p = 0; p < m; p++) { let u = 0, v = 0; for (let q = 0; q <= J; q++) { u += re[q] * bas[q][p]; v += im[q] * bas[q][p]; } fr[p] = u; fi[p] = v; const w = Math.hypot(u, v); amp[p] = w; A2 += w * w; }
    const nA = Math.sqrt(A2); for (let p = 0; p < m; p++) g[p] = amp[p] / nA;
    for (let j = 0; j < nx; j++) { const B = bas[j % J + 1], o = da[j], F = j < J ? fr : fi, k = x[j] / c0; for (let p = 0; p < m; p++) o[p] = (B[p] * F[p] - k * bas[0][p] * fr[p]) / Math.max(amp[p], 1e-280); }
    const expect = sg => { const a = tri(re, sg), b = tri(im, sg); let v = 0; const G = new Float64Array(nx); for (let q = 0; q <= J; q++) v += re[q] * a[q] + im[q] * b[q]; for (let j = 0; j < J; j++) { G[j] = 2 * (a[j + 1] - x[j] * a[0] / c0); G[J + j] = 2 * (b[j + 1] - x[J + j] * a[0] / c0); } return [v, G]; };
    const [K, gK] = expect(1), [R2, gR] = expect(-1), R = Math.sqrt(R2), E = R * (1 + K) / 2, grad = gK.map((v, i) => R * v / 2 + E * gR[i] / (2 * R2));
    a.fill(0); b.fill(0); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const v = g[j * n + i]; a[j * P + i] = v; b[j * P + i] = v * v; }
    go(a, b); // split the spectra of g and g^2
    for (let q = 0; q < Q; q++) { const t = mir[q]; gr[q] = .5 * (a[q] + a[t]); gi[q] = .5 * (b[q] - b[t]); rr[q] = .5 * (b[q] + b[t]); ri[q] = -.5 * (a[q] - a[t]); }
    for (let q = 0; q < Q; q++) { c[q] = (gr[q] ** 2 + gi[q] ** 2) / Q; d[q] = (rr[q] ** 2 + ri[q] ** 2) / Q; } go(c, d); // c=H, d=P (even, so forward = inverse)
    // c + i d transformed together: both spectra are real and even
    mo.fill(0); for (let q = 0; q < Q; q++) { const t = 1 - c[q] * c[q]; let w = d[q]; for (let k = 0; k < 27; k++) { mo[k] += w; w *= t; } }
    let lam = C.off; for (let i = 0; i < 27; i++) { let s = 0; for (let k = 0; k < 27; k++) s += C.B[i][k] * mo[k]; Bm[i] = s; lam -= mo[i] * s; }
    const z = ZC * lam, dd = 3 * Math.PI ** 2 * z * (1 + z), cv = -2 * ZC * 3 * Math.PI ** 2 * (1 + 2 * z);
    for (let q = 0; q < Q; q++) { const H = c[q], t = 1 - H * H; let w = 0, wp = 0; for (let k = 26; k >= 0; k--) { wp = wp * t + w; w = w * t + cv * Bm[k]; } a[q] = d[q] * H * wp; b[q] = w; }
    go(a, b); for (let q = 0; q < Q; q++) { const t = mir[q], ar = .5 * (a[q] + a[t]), ai = .5 * (b[q] - b[t]), br = .5 * (b[q] + b[t]), bi = -.5 * (a[q] - a[t]); // products with the pair spectra, then inverse by conjugation
      const u = ar * gr[q] - ai * gi[q], v = ar * gi[q] + ai * gr[q], y = br * rr[q] - bi * ri[q], w = br * ri[q] + bi * rr[q]; c[q] = (u - w) / Q; d[q] = -(v + y) / Q; }
    go(c, d); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const p = j * n + i, q = j * P + i; fb[p] = 4 * (g[p] * -d[q] - c[q]); }
    const gd = new Float64Array(nx); let fg = 0; for (let p = 0; p < m; p++) fg += fb[p] * g[p]; const Cm = [];
    for (let j = 0; j < nx; j++) { const o = da[j]; let s = 0, t = 0; for (let p = 0; p < m; p++) { s += o[p] * fb[p]; t += o[p] * g[p]; } gd[j] = (s - t * fg) / nA; Cm.push([]); for (let i = 0; i <= j; i++) { const q = da[i]; let v = 0; for (let p = 0; p < m; p++) v += o[p] * q[p]; Cm[j][i] = v; Cm[i][j] = v; } }
    return { E, grad, z, d: dd, gd, Cm, R, K };
  }
  function rhs(X) {
    const w = wave(X), [u, v, r, pr, y1, y2, k1, k2] = X.slice(nx), { z, d } = w, [b0, b1] = C.b, S = C.S, by = b0 * y1 + b1 * y2;
    const M = 1 - C.th * d, Sy1 = S[0][0] * y1 + S[0][1] * y2, Sy2 = S[1][0] * y1 + S[1][1] * y2, p = 1 / r - d * by, om = p / (r * M), ySy = y1 * Sy1 + y2 * Sy2;
    const V = (r * r + p * p / M + y1 * y1 + y2 * y2 + d * ySy + pr * pr + k1 * k1 + k2 * k2) / 2, Vd = -p * by / M + C.th * p * p / (2 * M * M) + ySy / 2;
    const ga = Math.sqrt(d) * (1 - z * r * r / 2), gr_ = -Math.sqrt(d) * z * r, gd_ = ga / (2 * d) - Math.sqrt(d) * r * r / (6 * Math.PI ** 2 * (1 + 2 * z)), den = Math.sqrt(1 - ga * ga), N = 1 + u * u + v * v, H = Math.sqrt(N + 1), Y = u * H;
    const L = (N - ga * Y) / den, Lg = (ga * N - Y) / den ** 3, Lu = (2 * u - ga * (H + u * u / H)) / den, Lv = (2 * v - ga * u * v / H) / den, F = w.E * Lg * gd_ + Vd;
    const gt = new Float64Array(nx); for (let i = 0; i < nx; i++) gt[i] = L * w.grad[i] + F * w.gd[i];
    const A = [], B = []; for (let i = 0; i < nx; i++) { const s = i < J ? 1 : -1, o = i < J ? i + J : i - J; A.push(Array.from({ length: nx }, (_, j) => (i === j ? 1 : 0) - .5 * s * w.Cm[o][j])); B.push(.5 * s * gt[o]); }
    const dx = solveN(A, B, nx), du = w.E * Lv, dv = -w.E * Lu - du, dp = -r + om / r - w.E * Lg * gr_ - pr, q1 = r * om * d * b0 - y1 - d * Sy1 - k1, q2 = r * om * d * b1 - y2 - d * Sy2 - k2;
    let loss = du * du + pr * pr + k1 * k1 + k2 * k2, cl = 0; for (let i = 0; i < nx; i++) for (let j = 0; j < nx; j++) cl += dx[i] * w.Cm[i][j] * dx[j]; loss += cl;
    info = { R: w.R, K: w.K, E: V + w.E * L, E0: w.E, d, z, DH: 1 - 1 / (N * N), N, om, A: 1 / (Math.PI * d * om), P: loss, Pc: cl, u, v, s0: r, y: [y1, y2], phi: X[nx + 8], out: X[nx + 9], c2: X[1], dx };
    return Float64Array.from([...dx, du, dv, pr, dp, k1, k2, q1, q2, om, loss]);
  }
  let X = new Float64Array(D), t = 0; const dt = .025;
  function start(s) { X = new Float64Array(D); t = 0; const k = s === 2 ? 0 : s === 1 ? -1.2 : 1; X[0] = .018 * k; X[1] = -.003 * k; X[J] = -.014 * k; X[J + 1] = .002 * k; X.set([[.12, -.07, 1.105, -.095, .02, -.018, .04, -.05], [-.09, .043, .93, .056, .02, -.018, .04, -.05], [0, 0, 1, 0, 0, 0, 0, 0]][s], nx); }
  const ax = (a, b, s) => a.map((v, i) => v + s * b[i]);
  function step() { const a = rhs(X), b = rhs(ax(X, a, dt / 2)), c = rhs(ax(X, b, dt / 2)), d = rhs(ax(X, c, dt)); X = X.map((v, i) => v + dt / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); t += dt; }
  function snap(M, LC) { // state on the display grid; boundary velocity d|f|/dt
    rhs(X); const o = { ...info, t }, H = 2 * LC / (M - 1), F = new Float64Array(4 * M * M), w = new Float32Array(4 * M * M); let s = 0; for (let i = 0; i < nx; i++) s += X[i] * X[i]; const c0 = Math.sqrt(1 - s); let e = 0; for (let i = 0; i < nx; i++) e -= X[i] * o.dx[i] / c0;
    for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const r2 = (i * H - LC) ** 2 + (j * H - LC) ** 2, l = laguerre(J, r2), q = Math.exp(-r2 / 2) * H / Math.sqrt(Math.PI), p = j * M + i; let a = c0, b = 0, da = e, db = 0; for (let k = 0; k < J; k++) { a += X[k] * l[k + 1]; b += X[J + k] * l[k + 1]; da += o.dx[k] * l[k + 1]; db += o.dx[J + k] * l[k + 1]; } F[p] = a * q; F[M * M + p] = b * q; w[p] = q * (a * da + b * db) / Math.max(Math.hypot(a, b), 1e-280); }
    return { ...o, F, w };
  }
  return { start, step, snap, dt, get t() { return t; }, get info() { return info; } };
}
// 2. Aligned moving cloud whose wave labels follow the centre by the fraction lam (Secs. "B1", "clockcarry"). lam=0 is the main law.
function makeCarried(M, lam, LC) {
  LC = LC || 5.6; const G = 4, W = M + 8, S = W * W, h = 2 * LC / (M - 1), c = [-205 / 72, 8 / 5, -1 / 5, 8 / 315, -1 / 560].map(v => -v / (h * h)), e1 = [4 / 5, -1 / 5, 4 / 105, -1 / 280].map(v => v / h), A = () => [new Float64Array(S), new Float64Array(S)], f = A(), y = A(), k = [A(), A(), A(), A()], L = A(), Gd = A(), r = new Float64Array(S), sg = new Float64Array(S), gx = new Float64Array(S), gy = new Float64Array(S), X = i => (i - G) * h - LC, g = {}, st = { t: 0, out: 0, steps: 0 }, sub = Math.ceil(.25 / Math.min(.011, .064 * h * h)), dt = .25 / sub;
  const each = fn => { for (let j = G; j < W - G; j++) for (let i = G, p = j * W + G; i < W - G; i++, p++) fn(p, X(i), X(j)); };
  function rhs(F, D) {
    const [a, b] = F; let N = 0, sx = 0, sy = 0, s2 = 0, K = 0;
    for (let q = 0; q < 2; q++) { const v = F[q], o = L[q]; each(p => { let s = 2 * c[0] * v[p]; for (let d = 1; d < 5; d++) s += c[d] * (v[p - d] + v[p + d] + v[p - d * W] + v[p + d * W]); o[p] = s; }); }
    each((p, x, y) => { const n = a[p] * a[p] + b[p] * b[p]; r[p] = Math.sqrt(n); N += n; sx += x * n; sy += y * n; s2 += (x * x + y * y) * n; K += a[p] * L[0][p] + b[p] * L[1][p]; });
    const cx = sx / N, cy = sy / N, R2 = s2 / N - cx * cx - cy * cy, R = Math.sqrt(R2), E = R * (K + N) / 2, gc = (K + N) / (4 * R * N); let vx = 0, vy = 0;
    each((p, x, y) => { const q = .5 * R + gc * ((x - cx) ** 2 + (y - cy) ** 2 - R2), u = .5 * R * L[0][p] + q * a[p], v = .5 * R * L[1][p] + q * b[p], i = 1 / Math.max(r[p], 1e-150); Gd[0][p] = u; Gd[1][p] = v; const rt = (a[p] * v - b[p] * u) * i; sg[p] = rt; vx += 2 * (x - cx) * r[p] * rt; vy += 2 * (y - cy) * r[p] * rt; let s = 0, t = 0; for (let d = 1; d < 5; d++) { s += e1[d - 1] * (r[p + d] - r[p - d]); t += e1[d - 1] * (r[p + d * W] - r[p - d * W]); } gx[p] = s; gy[p] = t; });
    vx /= N; vy /= N; let Fx = 0, Fy = 0, P = 0; each(p => { sg[p] += lam * (vx * gx[p] + vy * gy[p]); P += sg[p] ** 2; Fx += sg[p] * gx[p]; Fy += sg[p] * gy[p]; });
    each((p, x, y) => { const i = 1 / Math.max(r[p], 1e-150), q = .5 * (sg[p] + 2 * lam * r[p] * ((x - cx) * Fx + (y - cy) * Fy)) * i; D[0][p] = Gd[1][p] + q * b[p]; D[1][p] = -(Gd[0][p] + q * a[p]); });
    Object.assign(g, { N, R, K, E, P, cx, cy, vx, vy, a: [0, 0, 1] }); return P;
  }
  const mix = (D, s) => { for (let q = 0; q < 2; q++) for (let p = 0; p < S; p++) y[q][p] = f[q][p] + s * D[q][p]; };
  function step() { const a = rhs(f, k[0]); mix(k[0], dt / 2); const b = rhs(y, k[1]); mix(k[1], dt / 2); const c = rhs(y, k[2]); mix(k[2], dt); const d = rhs(y, k[3]); for (let q = 0; q < 2; q++) for (let p = 0; p < S; p++) f[q][p] += dt / 6 * (k[0][q][p] + 2 * k[1][q][p] + 2 * k[2][q][p] + k[3][q][p]); st.out += dt / 6 * (a + 2 * b + 2 * c + d); st.steps++; st.t = st.steps * dt; }
  { let s = 0; each((p, x, y) => { const v = Math.exp(-((x + 1.2) ** 2 + y * y) / (2 * .64)); f[0][p] = v * Math.cos(.75 * (x + 1.2)); f[1][p] = v * Math.sin(.75 * (x + 1.2)); s += v * v; }); s = 1 / Math.sqrt(s); for (const v of f) for (let p = 0; p < S; p++) v[p] *= s; }
  const crop = (l, T) => { const o = new T(4 * M * M); l.forEach((v, q) => { for (let j = 0; j < M; j++) o.set(v.subarray((j + G) * W + G, (j + G) * W + G + M), (q * M + j) * M); }); return o; };
  function probe() { rhs(f, k[0]); const w = g.E / g.N; let s = 0; each(p => s += (k[0][0][p] - w * f[1][p]) ** 2 + (k[0][1][p] + w * f[0][p]) ** 2); return { t: st.t, out: st.out, res: Math.sqrt(s), ...g }; }
  return { st, sub, step, probe, field: () => crop(f, Float64Array), waveField: () => crop([sg], Float32Array) };
}
// 3. First pulse from one cloud reaching a second one (Sec. "pulse"): same law at both ends, eta_2 = xi_1, no return to the source.
function makeLink(M, src, spin, eps) {
  const A = makeEngine(M), B = makeEngine(M); if (src === 'weak') A.pulse(eps); else A.prepare(src); B.gauss(spin);
  const m = { ez: 0, er: 0, et: 0, ein: 0 }, st = A.st;
  function stage(i, s) { const F = i ? A.y : A.f, H = i ? B.y : B.f; const p = A.rhs(F, A.k[i], true), o = B.rhs(H, B.k[i], true, A.wave); if (s) { A.mix(A.k[i], s); B.mix(B.k[i], s); } return [p, ...o]; }
  function step() { const d = A.dt, a = stage(0, d / 2), b = stage(1, d / 2), c = stage(2, d), e = stage(3, 0), q = a.map((v, i) => d / 6 * (v + 2 * b[i] + 2 * c[i] + e[i])); A.update(); B.update(); A.st.out += q[0]; m.ein += q[0]; m.er += q[1]; m.ez += q[4]; m.et += q[2] + q[3]; A.st.steps++; A.st.t = A.st.steps * d; }
  function probe() { const a = A.probe(), o = B.rhs(B.f, B.k[0], true, A.wave), g = { ...B.g }; return { ...a, B: { ...g, ...m, P: o[0] + o[1] + o[2] + o[3] }, m: { ...m } }; }
  return { st, sub: A.sub, step, probe, field: () => A.field(), waveField: () => A.waveField(), field2: () => B.field(), wave2: () => B.waveField() };
}
const LINK = { 1: [5 / 2, 11 / 72, 19 / 54], '-1': [3 / 5, 2959 / 20280, 6823 / 26010] };
const contrast = (s, Q) => { const [a, b, d] = LINK[s]; return (a - b * Q) / (d * Q - a); };
// 4. Directed points inside a resting unit Gaussian (Sec. "hist:start"): dX=n, dpsi=-1-2 Im(X conj n). Area and heading give one clock.
function makeDots(n) {
  const p = []; for (let i = 0; i < n; i++) { const r = Math.sqrt(-Math.log(1 - Math.random())), a = 6.283185307179586 * Math.random(), s = 6.283185307179586 * Math.random(); p.push([r * Math.cos(a), r * Math.sin(a), s, 0, s]); }
  const F = q => { const c = Math.cos(q[2]), s = Math.sin(q[2]), v = q[1] * c - q[0] * s; return [c, s, -1 - 2 * v, (q[0] * s - q[1] * c) / 2]; };
  return { p, t: 0, step(dt) { const N = Math.max(1, Math.ceil(dt / .01)), h = dt / N; for (const q of p) for (let i = 0; i < N; i++) { const at = (k, s) => q.map((v, j) => j < 4 ? v + s * k[j] : v), a = F(q), b = F(at(a, h / 2)), c = F(at(b, h / 2)), d = F(at(c, h)); for (let j = 0; j < 4; j++) q[j] += h / 6 * (a[j] + 2 * b[j] + 2 * c[j] + d[j]); } this.t += dt; }, clocks() { return p.map(q => [(q[2] - q[4]) / 2, (q[2] - q[4]) / 2 - 2 * q[3]]); } };
}
if (typeof module !== 'undefined') Object.assign(module.exports, { makeJoint, makeCarried, makeLink, contrast, makeDots });
