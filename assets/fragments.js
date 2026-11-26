// IPERFrag – hero background: fragmented brittle plate drawn on <canvas id="cracks">
// ---------- Hero: fragmented brittle plate (Voronoi fragments, exploded from the impact point) ----------
(function () {
  const cv = document.getElementById("cracks");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Keep the part of polygon P on the side of point s_i (half-plane bisector of s_i, s_j)
  function clipHalf(P, ax, ay, nx, ny) {          // keep points with (p-a)·n <= 0
    const out = [];
    for (let k = 0; k < P.length; k++) {
      const p = P[k], q = P[(k + 1) % P.length];
      const dp = (p[0] - ax) * nx + (p[1] - ay) * ny, dq = (q[0] - ax) * nx + (q[1] - ay) * ny;
      if (dp <= 0) out.push(p);
      if ((dp < 0) !== (dq < 0) && dp !== dq) {
        const t = dp / (dp - dq);
        out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
      }
    }
    return out;
  }

  function draw() {
    const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    const W = r.width, H = r.height;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    seed = 11;

    const narrow = W < 700;
    const cx = W * (narrow ? 0.85 : 0.73), cy = H * 0.5;
    const R = Math.min(H * 0.36, W * (narrow ? 0.4 : 0.2));

    // Disc-shaped plate as a polygon
    const plate = [];
    for (let k = 0; k < 72; k++) { const a = k / 72 * Math.PI * 2; plate.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }

    // Seeds: denser near the impact → small fragments at the centre, large ones at the rim
    const seeds = [];
    const N = 190;
    for (let i = 0; i < N; i++) {
      const a = rnd() * Math.PI * 2, d = R * Math.pow(rnd(), 1.9) * 1.02;
      seeds.push([cx + d * Math.cos(a), cy + d * Math.sin(a)]);
    }

    const frags = [];
    for (let i = 0; i < N; i++) {
      let P = plate.slice();
      const [sx, sy] = seeds[i];
      for (let j = 0; j < N && P.length; j++) {
        if (j === i) continue;
        const [tx, ty] = seeds[j];
        P = clipHalf(P, (sx + tx) / 2, (sy + ty) / 2, tx - sx, ty - sy);
      }
      if (P.length < 3) continue;
      let gx = 0, gy = 0, A = 0;
      for (let k = 0; k < P.length; k++) {
        const p = P[k], q = P[(k + 1) % P.length], c = p[0] * q[1] - q[0] * p[1];
        A += c; gx += (p[0] + q[0]) * c; gy += (p[1] + q[1]) * c;
      }
      A /= 2; if (Math.abs(A) < 1) continue;
      frags.push({ P, gx: gx / (6 * A), gy: gy / (6 * A), A: Math.abs(A) });
    }

    // Impact glow
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.55);
    g.addColorStop(0, "rgba(180,50,31,.20)"); g.addColorStop(1, "rgba(180,50,31,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 0.55, 0, Math.PI * 2); ctx.fill();

    // Fragments: pushed outward and slightly rotated, shaded by size
    const Amax = Math.max(...frags.map(f => f.A));
    ctx.lineJoin = "round";
    for (const f of frags) {
      const dx = f.gx - cx, dy = f.gy - cy, dist = Math.hypot(dx, dy) || 1;
      const push = 2 + 0.28 * dist;
      const ox = dx / dist * push, oy = dy / dist * push;
      const rot = (rnd() - 0.5) * 0.12;
      const cr = Math.cos(rot), sr = Math.sin(rot), shrink = 0.95;
      ctx.beginPath();
      f.P.forEach(([x, y], k) => {
        const lx = (x - f.gx) * shrink, ly = (y - f.gy) * shrink;
        const X = f.gx + ox + lx * cr - ly * sr, Y = f.gy + oy + lx * sr + ly * cr;
        k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
      });
      ctx.closePath();
      const s = Math.sqrt(f.A / Amax);                    // 0 = tiny, 1 = largest
      const light = 92 - 10 * s + rnd() * 4;
      ctx.fillStyle = s < 0.18 ? `hsla(8, 60%, ${84 + rnd() * 6}%, .95)` : `hsla(210, 10%, ${light}%, .95)`;
      ctx.fill();
      ctx.strokeStyle = "rgba(40,46,54,.55)"; ctx.lineWidth = 0.8; ctx.stroke();
    }

    // Fine debris flying out of the plate
    for (let i = 0; i < 70; i++) {
      const a = rnd() * Math.PI * 2, d = R * (1.32 + rnd() * 0.3);
      const x = cx + d * Math.cos(a), y = cy + d * Math.sin(a), s = 1 + rnd() * 2.5;
      ctx.fillStyle = `rgba(60,66,74,${0.25 + rnd() * 0.3})`;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s, y + s * .4); ctx.lineTo(x + s * .3, y + s); ctx.closePath(); ctx.fill();
    }

    // Left fade so the text stays readable
    const fade = ctx.createLinearGradient(0, 0, W * (narrow ? 0.9 : 0.62), 0);
    fade.addColorStop(0, "rgba(255,255,255,.96)"); fade.addColorStop(.7, "rgba(255,255,255,.75)"); fade.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = fade; ctx.fillRect(0, 0, W, H);
  }
  draw();
  let t; window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(draw, 120); });
})();
