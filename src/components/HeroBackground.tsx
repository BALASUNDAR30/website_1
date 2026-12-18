"use client";
import { useEffect, useRef } from "react";

export type HeroVariant =
  | "network" | "waves" | "helix" | "orbits" | "sequence" | "neural"
  | "bars" | "scatter" | "clusters" | "stream" | "ripples";

type Mouse = { x: number; y: number };
type Draw = (ctx: CanvasRenderingContext2D, t: number, m: Mouse) => void;
type Factory = (w: number, h: number) => Draw;

const B = "37,99,235";
const S = "59,155,245";
const N = "27,58,107";
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const TAU = Math.PI * 2;

/* ---------- 1. network: drifting nodes, links glow near the cursor ---------- */
const network: Factory = (w, h) => {
  const LINK = 160;
  const nodes = Array.from({ length: Math.max(26, Math.min(85, Math.round((w * h) / 13000))) }, (_, i) => ({
    x: rnd(0, w), y: rnd(0, h), vx: rnd(-0.17, 0.17), vy: rnd(-0.17, 0.17), r: rnd(1.6, 3.8), hot: i % 7 === 0, ph: rnd(0, TAU),
  }));
  return (ctx, t, m) => {
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < -20) n.x = w + 20; else if (n.x > w + 20) n.x = -20;
      if (n.y < -20) n.y = h + 20; else if (n.y > h + 20) n.y = -20;
    }
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > LINK) continue;
      const near = Math.hypot((a.x + b.x) / 2 - m.x, (a.y + b.y) / 2 - m.y) < 140;
      ctx.strokeStyle = `rgba(${B},${(1 - d / LINK) * (near ? 0.7 : 0.34)})`;
      ctx.lineWidth = near ? 1.3 : 1;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    for (const n of nodes) {
      const pulse = 0.5 + 0.5 * Math.sin(t / 900 + n.ph);
      const near = Math.hypot(n.x - m.x, n.y - m.y) < 140;
      ctx.fillStyle = n.hot ? `rgba(${S},${0.45 + 0.4 * pulse})` : `rgba(${B},${near ? 0.85 : 0.5})`;
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r * (n.hot ? 1.4 : 1) * (near ? 1.3 : 1), 0, TAU); ctx.fill();
      if (n.hot) {
        ctx.strokeStyle = `rgba(${S},${0.25 * (1 - pulse)})`; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 1.4 + pulse * 12, 0, TAU); ctx.stroke();
      }
    }
  };
};

/* ---------- 2. waves: layered flowing sine lines ---------- */
const waves: Factory = (w, h) => {
  const L = [0, 1, 2, 3, 4].map((i) => ({ y: h * (0.4 + i * 0.12), a: 14 + i * 8, f: 0.0042 - i * 0.0004, sp: 0.0005 + i * 0.00014, ph: i * 1.3 }));
  return (ctx, t) => {
    L.forEach((l, i) => {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const y = l.y + Math.sin(x * l.f + t * l.sp + l.ph) * l.a + Math.sin(x * l.f * 2.3 + t * l.sp * 1.7) * l.a * 0.3;
        if (x) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      }
      ctx.strokeStyle = `rgba(${i % 2 ? S : B},${0.2 + i * 0.05})`; ctx.lineWidth = 1.6; ctx.stroke();
      if (i === 4) { ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fillStyle = `rgba(${B},0.06)`; ctx.fill(); }
    });
  };
};

/* ---------- 3. helix: two rotating DNA double helices ---------- */
const helix: Factory = (w, h) => {
  const H = [
    { cx: w > 700 ? w * 0.88 : w * 0.9, R: w > 700 ? 62 : 34, al: 1, sp: 0.0014 },
    { cx: w > 700 ? w * 0.06 : -10, R: w > 700 ? 40 : 24, al: 0.55, sp: -0.001 },
  ];
  return (ctx, t) => {
    for (const s of H) {
      const steps = Math.ceil(h / 9) + 2, ph = t * s.sp;
      const pts = Array.from({ length: steps }, (_, i) => {
        const a = i * 0.27 + ph;
        return { y: i * 9, x1: s.cx + Math.sin(a) * s.R, x2: s.cx - Math.sin(a) * s.R, d: Math.cos(a) };
      });
      pts.forEach((p, i) => {
        if (i % 3 === 0) { ctx.strokeStyle = `rgba(${S},${0.3 * s.al})`; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(p.x1, p.y); ctx.lineTo(p.x2, p.y); ctx.stroke(); }
      });
      for (const key of ["x1", "x2"] as const) {
        ctx.beginPath();
        pts.forEach((p, i) => (i ? ctx.lineTo(p[key], p.y) : ctx.moveTo(p[key], p.y)));
        ctx.strokeStyle = `rgba(${key === "x1" ? B : N},${0.5 * s.al})`; ctx.lineWidth = 2; ctx.stroke();
        pts.forEach((p, i) => {
          if (i % 3) return;
          ctx.fillStyle = `rgba(${key === "x1" ? B : S},${(0.45 + 0.35 * (key === "x1" ? p.d : -p.d)) * s.al})`;
          ctx.beginPath(); ctx.arc(p[key], p.y, 3.2, 0, TAU); ctx.fill();
        });
      }
    }
  };
};

/* ---------- 4. orbits: rings with nodes circling (three divisions + one) ---------- */
const orbits: Factory = (w, h) => {
  const cx = w > 700 ? w * 0.78 : w * 0.5, cy = h * 0.5;
  const k = Math.min(1, w / 1000 + 0.35);
  const rings = [
    { r: 85 * k, n: 1, sp: 0.0007 }, { r: 150 * k, n: 2, sp: -0.00045 }, { r: 220 * k, n: 3, sp: 0.00032 }, { r: 300 * k, n: 4, sp: -0.00022 },
  ];
  return (ctx, t) => {
    rings.forEach((g, ri) => {
      ctx.strokeStyle = `rgba(${B},0.22)`; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, g.r, 0, TAU); ctx.stroke();
      for (let i = 0; i < g.n; i++) {
        const a = (i * TAU) / g.n + t * g.sp + ri;
        ctx.strokeStyle = `rgba(${S},0.45)`; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(cx, cy, g.r, a - 0.5 * Math.sign(g.sp), a, g.sp < 0); ctx.stroke();
        ctx.fillStyle = `rgba(${i % 2 ? S : B},0.8)`;
        ctx.beginPath(); ctx.arc(cx + Math.cos(a) * g.r, cy + Math.sin(a) * g.r, 5 - ri * 0.4, 0, TAU); ctx.fill();
      }
    });
    ctx.fillStyle = `rgba(${B},0.6)`; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, TAU); ctx.fill();
    ctx.strokeStyle = `rgba(${S},${0.3 + 0.2 * Math.sin(t / 700)})`; ctx.beginPath(); ctx.arc(cx, cy, 14 + 3 * Math.sin(t / 700), 0, TAU); ctx.stroke();
  };
};

/* ---------- 5. sequence: falling A/T/C/G letters ---------- */
const sequence: Factory = (w, h) => {
  const colW = 30, rowH = 20, L = "ATCG";
  const C = Array.from({ length: Math.ceil(w / colW) }, (_, i) => ({ x: i * colW + 8, sp: rnd(0.02, 0.06), off: rnd(0, h), len: Math.floor(rnd(6, 14)), seed: Math.floor(rnd(0, 1e5)) }));
  return (ctx, t) => {
    ctx.font = "600 15px ui-monospace, SFMono-Regular, Menlo, monospace";
    for (const c of C) {
      const head = (c.off + t * c.sp) % (h + c.len * rowH);
      for (let k = 0; k < c.len; k++) {
        const y = head - k * rowH;
        if (y < -rowH || y > h + rowH) continue;
        ctx.fillStyle = `rgba(${k === 0 ? S : B},${k === 0 ? 0.5 : (1 - k / c.len) * 0.26})`;
        ctx.fillText(L[(c.seed + k * 7 + Math.floor(t / 2200 + c.x)) % 4], c.x, y);
      }
    }
  };
};

/* ---------- 6. neural: layered network with pulses travelling along edges ---------- */
const neural: Factory = (w, h) => {
  const layers = w > 700 ? 6 : 4;
  const nodes = Array.from({ length: layers }, (_, l) => {
    const n = l === 0 || l === layers - 1 ? 3 : 5;
    return Array.from({ length: n }, (_, i) => ({ x: w * (0.06 + (0.88 * l) / (layers - 1)), y: h * (0.14 + (0.72 * (i + 0.5)) / n) }));
  });
  const pulse = () => { const l = Math.floor(rnd(0, layers - 1)); return { a: nodes[l][Math.floor(rnd(0, nodes[l].length))], b: nodes[l + 1][Math.floor(rnd(0, nodes[l + 1].length))], p: rnd(0, 1), sp: rnd(0.004, 0.011) }; };
  const pulses = Array.from({ length: 18 }, pulse);
  return (ctx, t) => {
    ctx.lineWidth = 1; ctx.strokeStyle = `rgba(${B},0.12)`;
    for (let l = 0; l < layers - 1; l++) for (const a of nodes[l]) for (const b of nodes[l + 1]) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    nodes.forEach((layer, l) => layer.forEach((n, i) => {
      const g = 0.5 + 0.5 * Math.sin(t / 800 + l * 0.9 + i);
      ctx.fillStyle = `rgba(${B},${0.25 + 0.3 * g})`; ctx.beginPath(); ctx.arc(n.x, n.y, 6, 0, TAU); ctx.fill();
      ctx.strokeStyle = `rgba(${S},0.5)`; ctx.beginPath(); ctx.arc(n.x, n.y, 9 + g * 2, 0, TAU); ctx.stroke();
    }));
    pulses.forEach((p, i) => {
      p.p += p.sp;
      if (p.p > 1) pulses[i] = pulse();
      const x = p.a.x + (p.b.x - p.a.x) * p.p, y = p.a.y + (p.b.y - p.a.y) * p.p;
      ctx.fillStyle = `rgba(${S},0.9)`; ctx.beginPath(); ctx.arc(x, y, 3, 0, TAU); ctx.fill();
      ctx.fillStyle = `rgba(${S},0.2)`; ctx.beginPath(); ctx.arc(x, y, 8, 0, TAU); ctx.fill();
    });
  };
};

/* ---------- 7. bars: breathing bar chart with a live line chart ---------- */
const bars: Factory = (w, h) => {
  const n = Math.max(18, Math.floor(w / 34)), bw = w / n;
  const P = Array.from({ length: n }, () => ({ ph: rnd(0, TAU), sp: rnd(0.0006, 0.0014) }));
  return (ctx, t) => {
    P.forEach((p, i) => {
      const v = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * p.sp + p.ph));
      const bh = h * 0.45 * v;
      ctx.fillStyle = `rgba(${i % 3 ? B : S},${0.1 + 0.1 * v})`;
      ctx.fillRect(i * bw + 5, h - bh, bw - 10, bh);
    });
    const pts = Array.from({ length: 20 }, (_, i) => ({ x: (w * i) / 19, y: h * 0.38 + Math.sin(i * 0.5 + t * 0.0008) * h * 0.12 + Math.sin(i * 0.23 + t * 0.0005) * h * 0.08 }));
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.strokeStyle = `rgba(${S},0.6)`; ctx.lineWidth = 2; ctx.stroke();
    pts.forEach((p) => { ctx.fillStyle = "rgba(255,255,255,0.95)"; ctx.strokeStyle = `rgba(${S},0.9)`; ctx.beginPath(); ctx.arc(p.x, p.y, 3.2, 0, TAU); ctx.fill(); ctx.stroke(); });
  };
};

/* ---------- 8. scatter: Manhattan-plot dots with travelling peaks ---------- */
const scatter: Factory = (w, h) => {
  const n = Math.floor(w / 9), base = h * 0.84;
  const D = Array.from({ length: n }, (_, i) => ({ x: (i + 0.5) * (w / n), noise: rnd(3, 40), ph: rnd(0, TAU) }));
  return (ctx, t) => {
    ctx.strokeStyle = `rgba(${B},0.3)`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, base + 8); ctx.lineTo(w, base + 8); ctx.stroke();
    ctx.setLineDash([6, 6]); ctx.strokeStyle = `rgba(${S},0.5)`; ctx.beginPath(); ctx.moveTo(0, h * 0.45); ctx.lineTo(w, h * 0.45); ctx.stroke(); ctx.setLineDash([]);
    const p1 = w * (0.5 + 0.38 * Math.sin(t * 0.0002)), p2 = w * (0.5 + 0.42 * Math.sin(t * 0.00014 + 2));
    D.forEach((d, i) => {
      const peak = Math.exp(-(((d.x - p1) / 38) ** 2)) * h * 0.36 + Math.exp(-(((d.x - p2) / 28) ** 2)) * h * 0.22;
      const y = base - d.noise * (0.65 + 0.35 * Math.sin(t * 0.002 + d.ph)) - peak;
      const hi = peak > h * 0.1;
      ctx.fillStyle = hi ? `rgba(${S},0.95)` : `rgba(${i % 2 ? B : N},0.5)`;
      ctx.beginPath(); ctx.arc(d.x, y, hi ? 3.6 : 2.6, 0, TAU); ctx.fill();
    });
  };
};

/* ---------- 9. clusters: linked groups drifting and orbiting ---------- */
const clusters: Factory = (w, h) => {
  const K = w > 700 ? 5 : 3;
  const C = Array.from({ length: K }, () => ({
    cx: rnd(0.12, 0.88) * w, cy: rnd(0.2, 0.85) * h, vx: rnd(-0.14, 0.14), vy: rnd(-0.1, 0.1),
    m: Array.from({ length: 6 }, () => ({ r: rnd(26, 62), a: rnd(0, TAU), sp: rnd(0.0004, 0.001) * (Math.random() < 0.5 ? -1 : 1) })),
  }));
  return (ctx, t) => {
    const pos = C.map((c) => {
      c.cx += c.vx; c.cy += c.vy;
      if (c.cx < 40 || c.cx > w - 40) c.vx *= -1;
      if (c.cy < 40 || c.cy > h - 40) c.vy *= -1;
      return c.m.map((m) => ({ x: c.cx + Math.cos(m.a + t * m.sp) * m.r, y: c.cy + Math.sin(m.a + t * m.sp) * m.r }));
    });
    C.forEach((c, i) => C.slice(i + 1).forEach((d) => {
      const dist = Math.hypot(c.cx - d.cx, c.cy - d.cy);
      if (dist < Math.max(300, w * 0.4)) { ctx.strokeStyle = `rgba(${S},0.22)`; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.moveTo(c.cx, c.cy); ctx.lineTo(d.cx, d.cy); ctx.stroke(); ctx.setLineDash([]); }
    }));
    C.forEach((c, i) => {
      pos[i].forEach((p, j) => {
        ctx.strokeStyle = `rgba(${B},0.3)`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(c.cx, c.cy); ctx.lineTo(p.x, p.y); ctx.stroke();
        const q = pos[i][(j + 1) % pos[i].length]; ctx.strokeStyle = `rgba(${B},0.16)`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        ctx.fillStyle = `rgba(${B},0.65)`; ctx.beginPath(); ctx.arc(p.x, p.y, 3.2, 0, TAU); ctx.fill();
      });
      ctx.fillStyle = `rgba(${S},0.9)`; ctx.beginPath(); ctx.arc(c.cx, c.cy, 6, 0, TAU); ctx.fill();
      ctx.strokeStyle = `rgba(${S},0.35)`; ctx.beginPath(); ctx.arc(c.cx, c.cy, 11 + 2 * Math.sin(t / 600 + i), 0, TAU); ctx.stroke();
    });
  };
};

/* ---------- 10. stream: data rising like a feed ---------- */
const stream: Factory = (w, h) => {
  const mk = () => ({ x: rnd(0, w), y: rnd(0, h), sp: rnd(0.35, 1.3), len: rnd(16, 52), a: rnd(0.2, 0.5), hot: Math.random() < 0.15, ph: rnd(0, TAU) });
  const P = Array.from({ length: Math.max(24, Math.floor(w / 16)) }, mk);
  return (ctx, t) => {
    for (const p of P) {
      p.y -= p.sp;
      if (p.y + p.len < -10) { p.y = h + 10; p.x = rnd(0, w); }
      const x = p.x + Math.sin(t / 1200 + p.ph) * 6;
      const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.len);
      g.addColorStop(0, `rgba(${p.hot ? S : B},${p.a})`); g.addColorStop(1, `rgba(${B},0)`);
      ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x, p.y); ctx.lineTo(x, p.y + p.len); ctx.stroke();
      ctx.fillStyle = `rgba(${p.hot ? S : B},${Math.min(0.9, p.a + 0.3)})`; ctx.beginPath(); ctx.arc(x, p.y, p.hot ? 3 : 2, 0, TAU); ctx.fill();
    }
  };
};

/* ---------- 11. ripples: signal rings radiating outward ---------- */
const ripples: Factory = (w, h) => {
  const E = [{ x: w > 700 ? w * 0.8 : w * 0.5, y: h * 0.5, off: 0 }, { x: w * 0.14, y: h * 0.78, off: 1300 }];
  const PERIOD = 3600, maxR = Math.min(Math.max(w, h) * 0.75, 520);
  return (ctx, t) => {
    for (const e of E) {
      for (let k = 0; k < 4; k++) {
        const ph = ((t + e.off + (k * PERIOD) / 4) % PERIOD) / PERIOD;
        ctx.strokeStyle = `rgba(${k % 2 ? S : B},${(1 - ph) * 0.45})`; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(e.x, e.y, 10 + ph * maxR, 0, TAU); ctx.stroke();
      }
      ctx.fillStyle = `rgba(${B},0.8)`; ctx.beginPath(); ctx.arc(e.x, e.y, 6, 0, TAU); ctx.fill();
      ctx.fillStyle = `rgba(${S},${0.25 + 0.15 * Math.sin(t / 500)})`; ctx.beginPath(); ctx.arc(e.x, e.y, 14, 0, TAU); ctx.fill();
    }
  };
};

const FACTORIES: Record<HeroVariant, Factory> = { network, waves, helix, orbits, sequence, neural, bars, scatter, clusters, stream, ripples };

/**
 * Decorative animated hero background. Pauses off-screen and in background tabs,
 * renders one still frame when the visitor prefers reduced motion. aria-hidden, no pointer events.
 */
export function HeroBackground({ variant = "network" }: { variant?: HeroVariant }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let draw: Draw = () => {};
    let w = 0, h = 0, raf = 0, visible = true;
    const mouse: Mouse = { x: -9999, y: -9999 };

    const frame = (t: number) => { ctx.clearRect(0, 0, w, h); ctx.lineCap = "butt"; draw(ctx, t, mouse); };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw = FACTORIES[variant](w, h);
      if (reduce) frame(1500);
    };
    const loop = (t: number) => { if (visible && !document.hidden) frame(t); raf = requestAnimationFrame(loop); };
    const onMove = (e: MouseEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = mouse.y = -9999; };

    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(canvas);
    if (!reduce) {
      raf = requestAnimationFrame(loop);
      window.addEventListener("mousemove", onMove, { passive: true });
      document.addEventListener("mouseleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      window.removeEventListener("mousemove", onMove); document.removeEventListener("mouseleave", onLeave);
    };
  }, [variant]);

  return (
    <>
      <div className="orb pointer-events-none absolute -left-24 top-10 h-[26rem] w-[26rem] rounded-full bg-brand/15 blur-3xl" aria-hidden="true" />
      <div className="orb orb-b pointer-events-none absolute -right-24 bottom-0 h-[30rem] w-[30rem] rounded-full bg-teal/20 blur-3xl" aria-hidden="true" />
      <canvas ref={ref} aria-hidden="true" data-hero-bg={variant} className="pointer-events-none absolute inset-0 h-full w-full" />
    </>
  );
}
