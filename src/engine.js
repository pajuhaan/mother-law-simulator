"use strict";
// Mother Law v8 engine, IEEE float64. Sec. "scheme" and App. "inverse" of the paper.
// The stored field is h*f, so sums of squared moduli are integrals.
function makeEngine(M, LC) {
  LC = LC || 5.6;
  const G = 4, W = M + 2 * G, S = W * W, h = 2 * LC / (M - 1);
  const c = [-205 / 72, 8 / 5, -1 / 5, 8 / 315, -1 / 560].map(v => -v / (h * h));
  const c0 = 2 * c[0], c1 = c[1], c2 = c[2], c3 = c[3], c4 = c[4];
  const A = n => Array.from({ length: n }, () => new Float64Array(S));
  const f = A(4), y = A(4), k = [A(4), A(4), A(4), A(4)], L = A(4), z = A(4), e = A(3), b = A(3);
  const n = new Float64Array(S), r = new Float64Array(S), u = new Float64Array(S), pr = new Float64Array(S);
  const wave = A(4); // boundary velocity dD0/dt (scalar, three spin channels), filled when asked
  const X = i => (i - G) * h - LC;
  const sub = Math.ceil(.25 / Math.min(.011, .064 * h * h)), dt = .25 / sub;
  const st = { t0: 0, t: 0, out: 0, steps: 0 };
  const g = {}; // globals of the last evaluated state
  function rhs(F, D, keep, inc) { // inc: incident boundary velocity (4 fields), only for a receiving cloud
    const [f0, f1, f2, f3] = F, [z0, z1, z2, z3] = z, [e0, e1, e2] = e, [b0, b1, b2] = b, [L0, L1, L2, L3] = L;
    let N = 0, sx = 0, sy = 0, s2 = 0, K = 0, a0 = 0, a1 = 0, a2 = 0;
    for (let q = 0; q < 4; q++) {
      const v = F[q], o = L[q];
      for (let j = G; j < W - G; j++) for (let p = j * W + G, E = p + M; p < E; p++)
        o[p] = c0 * v[p] + c1 * (v[p - 1] + v[p + 1] + v[p - W] + v[p + W]) + c2 * (v[p - 2] + v[p + 2] + v[p - 2 * W] + v[p + 2 * W])
          + c3 * (v[p - 3] + v[p + 3] + v[p - 3 * W] + v[p + 3 * W]) + c4 * (v[p - 4] + v[p + 4] + v[p - 4 * W] + v[p + 4 * W]);
    }
    for (let j = G; j < W - G; j++) { const yy = X(j);
      for (let i = G, p = j * W + G; i < W - G; i++, p++) {
        const xx = X(i), A0 = f0[p], A1 = f1[p], B0 = f2[p], B1 = f3[p];
        const nn = A0 * A0 + A1 * A1 + B0 * B0 + B1 * B1, rr = Math.sqrt(nn), q = 1 / Math.max(rr, 1e-125);
        n[p] = nn; r[p] = rr; const u0 = A0 * q, u1 = A1 * q, w0 = B0 * q, w1 = B1 * q;
        z0[p] = u0; z1[p] = u1; z2[p] = w0; z3[p] = w1;
        const x0 = 2 * (u0 * w0 + u1 * w1), x1 = 2 * (u0 * w1 - u1 * w0), x2 = u0 * u0 + u1 * u1 - w0 * w0 - w1 * w1;
        e0[p] = x0; e1[p] = x1; e2[p] = x2;
        N += nn; sx += xx * nn; sy += yy * nn; s2 += (xx * xx + yy * yy) * nn;
        K += A0 * L0[p] + A1 * L1[p] + B0 * L2[p] + B1 * L3[p];
        a0 += nn * x0; a1 += nn * x1; a2 += nn * x2;
      } }
    const cx = sx / N, cy = sy / N, R2 = s2 / N - cx * cx - cy * cy, R = Math.sqrt(R2), E = .5 * R * (K + N);
    a0 /= N; a1 /= N; a2 /= N;
    const gc = (K + N) / (4 * R * N);
    let i0 = 0, i1 = 0, i2 = 0;
    if (inc) { for (let p = 0; p < S; p++) { i0 += r[p] * inc[1][p]; i1 += r[p] * inc[2][p]; i2 += r[p] * inc[3][p]; } i0 /= N; i1 /= N; i2 /= N; }
    let k0 = 0, k1 = 0, k2 = 0, s0 = 0, s1 = 0, s22 = 0, m00 = 0, m01 = 0, m02 = 0, m11 = 0, m12 = 0, m22 = 0;
    for (let j = G; j < W - G; j++) { const yy = X(j) - cy;
      for (let i = G, p = j * W + G; i < W - G; i++, p++) {
        const xx = X(i) - cx, q = .5 * R + gc * (xx * xx + yy * yy - R2);
        let G0 = .5 * R * L0[p] + q * f0[p], G1 = .5 * R * L1[p] + q * f1[p], G2 = .5 * R * L2[p] + q * f2[p], G3 = .5 * R * L3[p] + q * f3[p];
        const u0 = z0[p], u1 = z1[p], w0 = z2[p], w1 = z3[p];
        if (inc) { // G - J* eta, with the variation of the mean spin
          const rr = r[p], x0 = e0[p], x1 = e1[p], x2 = e2[p], j1 = inc[1][p], j2 = inc[2][p], j3 = inc[3][p];
          const pa = inc[0][p] + ((x0 - a0) * (j1 - 2 * rr * i0) + (x1 - a1) * (j2 - 2 * rr * i1) + (x2 - a2) * (j3 - 2 * rr * i2)) * Math.SQRT1_2;
          let U0 = j1 - rr * i0, U1 = j2 - rr * i1, U2 = j3 - rr * i2; const o = U0 * x0 + U1 * x1 + U2 * x2; U0 = (U0 - o * x0) * Math.SQRT2; U1 = (U1 - o * x1) * Math.SQRT2; U2 = (U2 - o * x2) * Math.SQRT2;
          G0 -= pa * u0 + U2 * u0 + U0 * w0 + U1 * w1; G1 -= pa * u1 + U2 * u1 + U0 * w1 - U1 * w0; G2 -= pa * w0 + U0 * u0 - U1 * u1 - U2 * w0; G3 -= pa * w1 + U0 * u1 + U1 * u0 - U2 * w1;
        }
        const ar = u0 * G0 + u1 * G1, br = w0 * G2 + w1 * G3;
        const uu = u0 * G1 - u1 * G0 + w0 * G3 - w1 * G2; pr[p] = ar + br; u[p] = uu;
        const vr = u0 * G2 + u1 * G3, vi = u0 * G3 - u1 * G2, tr = w0 * G0 + w1 * G1, ti = w0 * G1 - w1 * G0;
        const q0 = vr + tr, q1 = vi - ti, q2 = ar - br; b0[p] = q0; b1[p] = q1; b2[p] = q2;
        const x0 = e0[p], x1 = e1[p], x2 = e2[p], rr = r[p], nn = n[p], ru = rr * uu;
        k0 += ru * (x0 - a0); k1 += ru * (x1 - a1); k2 += ru * (x2 - a2);
        const v0 = q0 + .5 * uu * (x0 - a0), v1 = q1 + .5 * uu * (x1 - a1), v2 = q2 + .5 * uu * (x2 - a2), ev = x0 * v0 + x1 * v1 + x2 * v2;
        s0 += rr * (v0 - x0 * ev + x1 * v2 - x2 * v1); s1 += rr * (v1 - x1 * ev + x2 * v0 - x0 * v2); s22 += rr * (v2 - x2 * ev + x0 * v1 - x1 * v0);
        m00 += nn * x0 * x0; m01 += nn * x0 * x1; m02 += nn * x0 * x2; m11 += nn * x1 * x1; m12 += nn * x1 * x2; m22 += nn * x2 * x2;
      } }
    k0 /= N; k1 /= N; k2 /= N; m00 /= N; m01 /= N; m02 /= N; m11 /= N; m12 /= N; m22 /= N;
    // average of r*T(r k/2): T v = -(v - e(e.v) + e x v)/2
    s0 = -.5 * (s0 / N + .5 * (k0 - m00 * k0 - m01 * k1 - m02 * k2 + a1 * k2 - a2 * k1));
    s1 = -.5 * (s1 / N + .5 * (k1 - m01 * k0 - m11 * k1 - m12 * k2 + a2 * k0 - a0 * k2));
    s22 = -.5 * (s22 / N + .5 * (k2 - m02 * k0 - m12 * k1 - m22 * k2 + a0 * k1 - a1 * k0));
    const y0 = 2 * k0 + 2 * s0, y1 = 2 * k1 + 2 * s1, y2 = 2 * k2 + 2 * s22;
    const A00 = .5 * (1 + m00), A01 = .5 * (m01 + a2), A02 = .5 * (m02 - a1), A10 = .5 * (m01 - a2), A11 = .5 * (1 + m11), A12 = .5 * (m12 + a0), A20 = .5 * (m02 + a1), A21 = .5 * (m12 - a0), A22 = .5 * (1 + m22);
    const C0 = A11 * A22 - A12 * A21, C1 = A12 * A20 - A10 * A22, C2 = A10 * A21 - A11 * A20, det = A00 * C0 + A01 * C1 + A02 * C2;
    const d0 = (y0 * C0 + y1 * (A02 * A21 - A01 * A22) + y2 * (A01 * A12 - A02 * A11)) / det;
    const d1 = (y0 * C1 + y1 * (A00 * A22 - A02 * A20) + y2 * (A02 * A10 - A00 * A12)) / det;
    const d2 = (y0 * C2 + y1 * (A01 * A20 - A00 * A21) + y2 * (A00 * A11 - A01 * A10)) / det;
    let P = 0, P0 = 0, P1 = 0, P2 = 0, P3 = 0; const [o0, o1, o2, o3] = D;
    for (let j = G; j < W - G; j++) for (let p = j * W + G, Z = p + M; p < Z; p++) {
      const x0 = e0[p], x1 = e1[p], x2 = e2[p], rr = r[p], uu = u[p], D0 = x0 - a0, D1 = x1 - a1, D2 = x2 - a2;
      const v0 = b0[p] + .5 * (D0 * uu + rr * (k0 - d0)), v1 = b1[p] + .5 * (D1 * uu + rr * (k1 - d1)), v2 = b2[p] + .5 * (D2 * uu + rr * (k2 - d2));
      const ev = x0 * v0 + x1 * v1 + x2 * v2;
      const w0 = -.5 * (v0 - x0 * ev + x1 * v2 - x2 * v1), w1 = -.5 * (v1 - x1 * ev + x2 * v0 - x0 * v2), w2 = -.5 * (v2 - x2 * ev + x0 * v1 - x1 * v0);
      const h0 = D0 * uu + 2 * w0 - rr * d0, h1 = D1 * uu + 2 * w1 - rr * d1, h2 = D2 * uu + 2 * w2 - rr * d2;
      const v = -(pr[p] + .5 * uu + .25 * (D0 * (h0 + 2 * rr * k0) + D1 * (h1 + 2 * rr * k1) + D2 * (h2 + 2 * rr * k2)));
      P += uu * uu + .5 * (h0 * h0 + h1 * h1 + h2 * h2);
      const Z0 = z0[p], Z1 = z1[p], Z2 = z2[p], Z3 = z3[p];
      o0[p] = uu * Z0 - v * Z1 + w2 * Z0 + w0 * Z2 + w1 * Z3; o1[p] = uu * Z1 + v * Z0 + w2 * Z1 + w0 * Z3 - w1 * Z2;
      o2[p] = uu * Z2 - v * Z3 + w0 * Z0 - w1 * Z1 - w2 * Z2; o3[p] = uu * Z3 + v * Z2 + w0 * Z1 + w1 * Z0 - w2 * Z3;
      if (keep) { wave[0][p] = uu; wave[1][p] = h0 * Math.SQRT1_2; wave[2][p] = h1 * Math.SQRT1_2; wave[3][p] = h2 * Math.SQRT1_2; }
      if (inc) { P0 += (uu - inc[0][p]) ** 2; P1 += (h0 * Math.SQRT1_2 - inc[1][p]) ** 2; P2 += (h1 * Math.SQRT1_2 - inc[2][p]) ** 2; P3 += (h2 * Math.SQRT1_2 - inc[3][p]) ** 2; }
    }
    g.N = N; g.R = R; g.K = K; g.E = E; g.P = P; g.cx = cx; g.cy = cy; g.a = [a0, a1, a2];
    return inc ? [P0, P1, P2, P3] : P;
  }
  function mix(D, s) { for (let q = 0; q < 4; q++) { const a = f[q], d = D[q], o = y[q]; for (let p = 0; p < S; p++) o[p] = a[p] + s * d[p]; } }
  function update() { for (let q = 0; q < 4; q++) { const a = f[q], A = k[0][q], B = k[1][q], C = k[2][q], D = k[3][q]; for (let p = 0; p < S; p++) a[p] += dt / 6 * (A[p] + 2 * B[p] + 2 * C[p] + D[p]); } }
  function step() {
    const P1 = rhs(f, k[0]); mix(k[0], .5 * dt); const P2 = rhs(y, k[1]); mix(k[1], .5 * dt); const P3 = rhs(y, k[2]); mix(k[2], dt); const P4 = rhs(y, k[3]);
    update(); st.out += dt / 6 * (P1 + 2 * P2 + 2 * P3 + P4); st.steps++; st.t = st.t0 + st.steps * dt;
  }
  function normalize() { let s = 0; for (const v of f) for (let p = 0; p < S; p++) s += v[p] * v[p]; s = 1 / Math.sqrt(s); for (const v of f) for (let p = 0; p < S; p++) v[p] *= s; }
  function add(fn, keep) { for (let j = G; j < W - G; j++) for (let i = G; i < W - G; i++) { const p = j * W + i, v = fn(X(i), X(j)); for (let q = 0; q < 4; q++) f[q][p] = (keep ? f[q][p] : 0) + v[q]; } normalize(); }
  function prepare(seed) {
    let rc = null;
    if (seed === 'random') { rc = []; const N = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283185307179586 * Math.random()); for (let i = 0; i < 5; i++) rc.push([1.6 * N() * .6, 1.6 * N() * .6, .7 + Math.random() * .7, N(), N(), .5 * N(), .5 * N()]); }
    add((x, y) => {
      const r2 = x * x + y * y; let A = 1, ph = 0, br = 0, bi = 0, ar = 1, ai = 0;
      if (seed === 'pair') { A = Math.exp(-((x - 1.1) ** 2 + 1.35 * y * y)) + Math.exp(-((x + 1.1) ** 2 + 1.35 * y * y)); ph = .13 * (x * x - y * y); br = .32; bi = .42 * x * y; }
      else if (seed === 'mixed' || seed === 'near') { const k = seed === 'mixed' ? 1 : .125; A = Math.exp(-.5 * (((1 + .1 * k) * x) ** 2 + ((1 - .1 * k) * y) ** 2)); ph = .13 * k * x * y; br = .15 * k * x; bi = .15 * k * y; }
      else if (seed === 'algebraic') { const q = x * x + 1.5 * y * y, t = (x * x - y * y) / (4 + q); A = 1 / (1 + q * q / 4); ph = 2 * Math.atan(t); br = .25 * (x * x - y * y) / (1 + q); bi = .5 * x * y / (1 + q); }
      else if (seed === 'breath') { A = Math.exp(-r2 / 2); ph = r2 / 8; }
      else if (seed === 'moving') { A = Math.exp(-((x + 1.2) ** 2 + y * y) / 1.28); ph = .75 * (x + 1.2); }
      else if (seed === 'vortex') { A = Math.exp(-r2 / 4); ar = x; ai = y; }
      else if (seed === 'random') { let v = [0, 0, 0, 0]; for (const c of rc) { const w = Math.exp(-((x - c[0]) ** 2 + (y - c[1]) ** 2) * c[2]); for (let q = 0; q < 4; q++) v[q] += w * c[3 + q]; } return v; }
      const C = Math.cos(ph) * A, D = Math.sin(ph) * A; return [ar * C - ai * D, ar * D + ai * C, br * C - bi * D, br * D + bi * C];
    });
    st.t0 = 0; st.t = 0; st.out = 0; st.steps = 0;
  }
  function pulse(eps) { const c = Math.cos(Math.PI / 8), s = Math.sin(Math.PI / 8), q = Math.sqrt(1 - eps * eps); add((x, y) => { const g = Math.exp(-(x * x + y * y) / 2); return [q * g, 0, eps * (c + s) * x * g, eps * (c - s) * y * g]; }); }
  function gauss(spin) { add((x, y) => { const g = Math.exp(-(x * x + y * y) / 2); return spin > 0 ? [g, 0, 0, 0] : [0, 0, g, 0]; }); }
  function kick(px, py, amp) { const th = Math.random() * 6.283; const C = amp * h * Math.cos(th), D = amp * h * Math.sin(th); add((x, y) => { const w = Math.exp(-((x - px) ** 2 + (y - py) ** 2) / .5); return [C * w * .6, D * w * .6, D * w, C * w]; }, true); }
  function load(F, t, out) { // continue from a stored state (cropped float64 field)
    for (let q = 0; q < 4; q++) { f[q].fill(0); for (let j = 0; j < M; j++) f[q].set(F.subarray((q * M + j) * M, (q * M + j + 1) * M), (j + G) * W + G); }
    st.t = t; st.out = out; st.steps = 0; st.t0 = t;
  }
  function crop(list, T) { const o = new T(M * M * list.length); for (let q = 0; q < list.length; q++) for (let j = 0; j < M; j++) { const s = (j + G) * W + G; o.set(list[q].subarray(s, s + M), (q * M + j) * M); } return o; }
  function probe() { // diagnostics of the current state; leaves k[0] = df/dt
    rhs(f, k[0], true); const w = g.E / g.N; let s = 0;
    for (let q = 0; q < 4; q += 2) for (let p = 0; p < S; p++) s += (k[0][q][p] - w * f[q + 1][p]) ** 2 + (k[0][q + 1][p] + w * f[q][p]) ** 2;
    return { t: st.t, out: st.out, res: Math.sqrt(s), ...g };
  }
  return { M, h, dt, sub, LC, f, y, k, g, wave, rhs, mix, update, pulse, gauss, st, step, prepare, kick, load, probe, field: T => crop(f, T || Float64Array), waveField: () => crop(wave, Float32Array) };
}

// ---- Observation rules: pair map (all pairs, FFT), shell response, clock and length ----
function fftPlan(n) {
  const c = new Float64Array(n / 2), s = new Float64Array(n / 2), rev = new Uint32Array(n); for (let i = 0; i < n / 2; i++) { c[i] = Math.cos(2 * Math.PI * i / n); s[i] = -Math.sin(2 * Math.PI * i / n); }
  for (let i = 1; i < n; i++) rev[i] = (rev[i >> 1] >> 1) | (i & 1 ? n >> 1 : 0);
  const br = new Float64Array(n), bi = new Float64Array(n);
  function line(re, im, o, d) { // decimation in time; copies strided data to a contiguous buffer
    for (let i = 0; i < n; i++) { const q = o + rev[i] * d; br[i] = re[q]; bi[i] = im[q]; }
    for (let len = 2; len <= n; len <<= 1) { const H = len >> 1, w = n / len; for (let i = 0; i < n; i += len) for (let k = 0, t = 0; k < H; k++, t += w) { const a = i + k, b = a + H, x = br[b] * c[t] - bi[b] * s[t], y = br[b] * s[t] + bi[b] * c[t]; br[b] = br[a] - x; bi[b] = bi[a] - y; br[a] += x; bi[a] += y; } }
    for (let i = 0; i < n; i++) { re[o + i * d] = br[i]; im[o + i * d] = bi[i]; }
  }
  return (re, im) => { for (let j = 0; j < n; j++) line(re, im, j * n, 1); for (let i = 0; i < n; i++) line(re, im, i, n); };
}
const plans = {};
function pairMap(F, M) {
  let P = 1; while (P < 2 * M - 1) P *= 2; const Q = P * P, go = plans[P] || (plans[P] = fftPlan(P)), Z = () => new Float64Array(Q);
  const m = M * M; let N = 0, a = [0, 0, 0]; const n = new Float64Array(m), s = [0, 1, 2].map(() => new Float64Array(m));
  for (let p = 0; p < m; p++) { const A = F[p], B = F[m + p], C = F[2 * m + p], D = F[3 * m + p]; n[p] = A * A + B * B + C * C + D * D; s[0][p] = 2 * (A * C + B * D); s[1][p] = 2 * (A * D - B * C); s[2][p] = A * A + B * B - C * C - D * D; N += n[p]; for (let i = 0; i < 3; i++) a[i] += s[i][p]; }
  a = a.map(v => v / N); const am = Math.hypot(...a) || 1e-300;
  const x0 = Z(), y0 = Z(), x1 = Z(), y1 = Z(), x2 = Z(), y2 = Z(); let Dn = 0;
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const p = j * M + i, q = j * P + i, r = Math.sqrt(n[p]), v = r ? Math.SQRT1_2 / r : 0; const d = [0, 1, 2].map(k => r ? s[k][p] * v - Math.SQRT1_2 * r * a[k] : 0);
    x0[q] = r; y0[q] = d[0]; x1[q] = d[1]; y1[q] = d[2]; Dn += n[p] + d[0] * d[0] + d[1] * d[1] + d[2] * d[2]; x2[q] = n[p] / N; y2[q] = (s[0][p] * a[0] + s[1][p] * a[1] + s[2][p] * a[2]) / (am * N); }
  go(x0, y0); go(x1, y1); go(x2, y2);
  const ar = Z(), ai = Z(), rr = Z(), ri = Z();
  for (let j = 0; j < P; j++) for (let i = 0; i < P; i++) { const q = j * P + i, t = ((P - j) % P) * P + (P - i) % P;
    ar[q] = .5 * (x0[q] ** 2 + y0[q] ** 2 + x0[t] ** 2 + y0[t] ** 2 + x1[q] ** 2 + y1[q] ** 2 + x1[t] ** 2 + y1[t] ** 2) / (Dn * Q);
    const nr = .5 * (x2[q] + x2[t]), ni = .5 * (y2[q] - y2[t]), wr = .5 * (y2[q] + y2[t]), wi = -.5 * (x2[q] - x2[t]);
    ai[q] = (nr * wr + ni * wi) / Q; rr[q] = (nr * nr + ni * ni) / Q; }
  go(ar, ai); go(rr, ri);
  const g = M - 1, w = 2 * M - 1, mu = new Float64Array(w * w), rho = new Float64Array(w * w), t2 = new Float64Array(w * w), H = new Float64Array(27); let mom = 0;
  for (let j = -g; j <= g; j++) for (let i = -g; i <= g; i++) { const q = ((j + P) % P) * P + (i + P) % P, o = (j + g) * w + i + g, A = i || j ? Math.min(1, Math.max(0, ar[q])) : 1;
    const t = (1 - A) * (1 + A); t2[o] = t; mu[o] = ai[q]; rho[o] = rr[q]; mom += rr[q] * t; let v = ai[q]; for (let k = 0; k < 27; k++) { H[k] += v; v *= t; } }
  return { h: H, mu, rho, t2, w, g, am, mom };
}
function projected(pm, B, half, sig) { // Fig. "evolution" rows b, c: pi*magnetization and azimuthal current
  const dz = 2 * half / (B - 1), G = new Float64Array(B * B);
  for (let j = -pm.g; j <= pm.g; j++) for (let i = -pm.g; i <= pm.g; i++) { const o = (j + pm.g) * pm.w + i + pm.g, d = Math.hypot(i, j) || 1, s = Math.sqrt(pm.t2[o]) / d, x = (s * i + half) / dz, y = (s * j + half) / dz, a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, m = pm.mu[o], q = b * B + a;
    G[q] += m * (1 - u) * (1 - v); G[q + 1] += m * u * (1 - v); G[q + B] += m * (1 - u) * v; G[q + B + 1] += m * u * v; }
  const R = Math.ceil(4 * sig / dz), ker = []; let s = 0; for (let i = -R; i <= R; i++) { const v = Math.exp(-.5 * (i * dz / sig) ** 2); ker.push(v); s += v; }
  const T = new Float64Array(B * B), O = new Float32Array(B * B * 2);
  for (let j = 0; j < B; j++) for (let i = 0; i < B; i++) { let v = 0; for (let k = -R; k <= R; k++) if (i + k >= 0 && i + k < B) v += ker[k + R] * G[j * B + i + k]; T[j * B + i] = v / s; }
  for (let j = 0; j < B; j++) for (let i = 0; i < B; i++) { let v = 0; for (let k = -R; k <= R; k++) if (j + k >= 0 && j + k < B) v += ker[k + R] * T[(j + k) * B + i]; G[j * B + i] = v / s * Math.PI / (dz * dz); }
  for (let j = 1; j < B - 1; j++) for (let i = 1; i < B - 1; i++) { const q = j * B + i, x = i * dz - half, y = j * dz - half, r = Math.hypot(x, y); O[2 * q] = G[q]; O[2 * q + 1] = r > 1e-9 ? -(x * (G[q + 1] - G[q - 1]) + y * (G[q + B] - G[q - B])) / (2 * dz * r) : 0; }
  return O;
}
const PLANCK_EV = Math.sqrt(6.62607015e-34 / (2 * Math.PI) * 299792458 / 6.67430e-11) * 299792458 ** 2 / 1.602176634e-19;
function readout(h, omega, C) {
  let lam = Math.log(8 * Math.sqrt(Math.PI)) - 2 + C.U; for (let j = 0; j < 51; j++) { let s = 0; for (let k = 0; k < 27; k++) s += C.J[j][k] * h[k]; lam -= .5 * C.weights[j] * s * s; }
  const zeta = C.spectral * lam / (2 * Math.PI ** 2), d = 3 * Math.PI ** 2 * zeta * (1 + zeta), [w0, w1] = C.w, A = 1 + d * C.L[0][0], B = d * C.L[0][1], D = 1 + d * C.L[1][1], det = A * D - B * B;
  const Rs = 1 - C.theta * d + d * d * (w0 * (D * w0 - B * w1) + w1 * (A * w1 - B * w0)) / det, x = d / Math.sqrt(Rs), alpha = Math.PI * x, def = d * (1 - x * zeta / (2 * d)) ** 2;
  const Am = alpha * C.C / Math.PI * Math.exp(alpha * C.delta / Math.PI), m = omega * C.kappa * Math.sqrt(C.K / (8 * Math.PI * Am)) * Math.exp(-Math.PI / (8 * alpha));
  return { inv: 1 / alpha, alpha, ae: Math.expm1(-.5 * Math.log1p(-def)), d, def, Z: Math.sqrt(Rs), m, eV: m * PLANCK_EV };
}
function twoClouds(pm, ro, Ls) { // open-field force and mixed velocity response of two copies of this cloud, face to face
  const B = 240, m = new Float64Array(B), c = new Float64Array(B); let tot = 0;
  for (let o = 0; o < pm.rho.length; o++) { const b = Math.min(B - 1, Math.floor(pm.t2[o] * B)); m[b] += pm.rho[o]; c[b] += pm.rho[o] * pm.t2[o]; tot += pm.rho[o]; }
  const list = []; for (let b = 0; b < B; b++) if (m[b] > 1e-16) list.push([m[b] / tot, c[b] / m[b]]);
  const Q = 2 * Math.PI * Math.sqrt(ro.d), C0 = Q * Q / (4 * Math.PI * ro.Z), NA = 48;
  return Ls.map(L => { let F = 0, Mx = 0; for (let i = 0; i < list.length; i++) for (let j = 0; j <= i; j++) { const [p, a] = list[i], [q, b] = list[j], x = 2 * Math.sqrt(a * b); let s = 0, v = 0; for (let k = 0; k < NA; k++) { const y = (a + b - x * Math.cos(2 * Math.PI * (k + .5) / NA)) / (L * L), w = 1 / ((1 + y) * Math.sqrt(1 + y)); s += w; v += (1 + y / 2) * w; } const g = p * q * (i === j ? 1 : 2) / NA; F += g * s; Mx += g * v; }
    F *= C0; Mx *= C0; return { L, F: F / (L * L), M: Mx / L, iF: 1 / F, iM: 1 / Mx, iY: 1 / (3 * Mx - 2 * F) }; });
}
if (typeof module !== 'undefined') module.exports = { makeEngine, pairMap, projected, readout, twoClouds };
