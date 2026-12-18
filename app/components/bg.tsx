"use client";

import React, { useEffect, useRef } from "react";

export type GridMode = "light" | "less-light" | "dark-light";

type FoggyGridBackgroundProps = {
  children?: React.ReactNode;
  /** Box color strength: light, less-light or dark-light */
  mode?: GridMode;
  /** Size of each small box in px */
  cellSize?: number;
  /** Change this number to get a different random arrangement of box colors */
  seed?: number;
  /** Extra Tailwind classes for the wrapper */
  className?: string;
  /**
   * true (default): the background is viewport-sized and stays put while the page scrolls,
   * so it never gets bigger than the screen, however long the page is.
   * false: the background is sized to the wrapper (use for small containers/cards).
   */
  fixed?: boolean;
};

/** Per-mode settings: border color, box tint ranges, and how many boxes get a tint. */
const MODES: Record<
  GridMode,
  {
    line: string;
    sat: [number, number];
    light: [number, number];
    alpha: [number, number];
    fill: number;
  }
> = {
  light: { line: "rgba(148,163,184,0.14)", sat: [40, 65], light: [95, 98], alpha: [0.3, 0.5], fill: 0.5 },
  "less-light": { line: "rgba(148,163,184,0.18)", sat: [40, 65], light: [93, 97], alpha: [0.35, 0.6], fill: 0.55 },
  "dark-light": { line: "rgba(148,163,184,0.24)", sat: [40, 65], light: [90, 95], alpha: [0.45, 0.7], fill: 0.6 },
};

// Similar cool tones (sky -> blue -> indigo -> violet)
const HUE_RANGE: [number, number] = [195, 265];

/** Small seeded random generator, so the arrangement stays the same between renders. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Cheap seeded value-noise (3 octaves). Returns a function (x, y) -> ~0..1. */
function makeFbm(seed: number) {
  const N = 256;
  const rand = mulberry32(seed);
  const lat = new Float32Array(N * N);
  for (let i = 0; i < lat.length; i++) lat[i] = rand();

  const smooth = (t: number) => t * t * (3 - 2 * t);

  const base = (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const fx = smooth(x - xi);
    const fy = smooth(y - yi);
    const x0 = xi & 255;
    const x1 = (xi + 1) & 255;
    const y0 = (yi & 255) * N;
    const y1 = ((yi + 1) & 255) * N;
    const top = lat[y0 + x0] + (lat[y0 + x1] - lat[y0 + x0]) * fx;
    const bottom = lat[y1 + x0] + (lat[y1 + x1] - lat[y1 + x0]) * fx;
    return top + (bottom - top) * fy;
  };

  return (x: number, y: number) => {
    let sum = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let o = 0; o < 3; o++) {
      sum += base(x * freq + o * 17.3, y * freq + o * 31.7) * amp;
      norm += amp;
      amp *= 0.5;
      freq *= 2;
    }
    return sum / norm;
  };
}

/** Grid stays faintly visible everywhere, clearer in the four corners. 0..1 */
function cornerBoost(u: number, v: number) {
  const cu = Math.min(u, 1 - u) / 0.5;
  const cv = Math.min(v, 1 - v) / 0.5;
  return Math.max(0, 1 - Math.sqrt(cu * cu + cv * cv));
}

/** Fog is thick in the middle, thin toward the corners. 0..1 */
function fogMask(u: number, v: number) {
  const dx = (u - 0.5) / 0.88;
  const dy = (v - 0.5) / 0.78;
  const t = Math.sqrt(dx * dx + dy * dy);
  if (t <= 0.25) return 1;
  if (t <= 0.65) return 1 - ((t - 0.25) / 0.4) * 0.45;
  if (t <= 1) return 0.55 - ((t - 0.65) / 0.35) * 0.43;
  return 0.12;
}

type FogLayer = {
  rgb: [number, number, number];
  /** noise feature size in px */
  sx: number;
  sy: number;
  gain: number;
  bias: number;
  /** noise offset, so every layer looks different */
  ox: number;
  oy: number;
  opacity: number;
};

const FOG_LAYERS: FogLayer[] = [
  { rgb: [224, 235, 247], sx: 429, sy: 273, gain: 2.8, bias: -0.55, ox: 40, oy: 70, opacity: 1 }, // grey-blue shade
  { rgb: [250, 252, 255], sx: 182, sy: 118, gain: 2.6, bias: -0.45, ox: 120, oy: 10, opacity: 0.9 }, // white wisps
];

/** Fog is computed at low resolution (1 pixel per STEP px) and scaled up smoothly: very cheap. */
const FOG_STEP = 6;

function drawFog(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  fbm: (x: number, y: number) => number,
  layer: FogLayer
) {
  const fw = Math.ceil(w / FOG_STEP);
  const fh = Math.ceil(h / FOG_STEP);
  const off = document.createElement("canvas");
  off.width = fw;
  off.height = fh;
  const octx = off.getContext("2d");
  if (!octx) return;

  const img = octx.createImageData(fw, fh);
  const d = img.data;
  const [r, g, b] = layer.rgb;

  for (let y = 0; y < fh; y++) {
    const py = y * FOG_STEP;
    for (let x = 0; x < fw; x++) {
      const px = x * FOG_STEP;
      const n = fbm(px / layer.sx + layer.ox, py / layer.sy + layer.oy);
      const a = clamp01(n * layer.gain + layer.bias) * fogMask(px / w, py / h);
      const i = (y * fw + x) * 4;
      d[i] = r;
      d[i + 1] = g;
      d[i + 2] = b;
      d[i + 3] = a * 255;
    }
  }
  octx.putImageData(img, 0, 0);

  ctx.save();
  ctx.globalAlpha = layer.opacity;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(off, 0, 0, fw, fh, 0, 0, fw * FOG_STEP, fh * FOG_STEP);
  ctx.restore();
}

/**
 * Static light-theme grid background: small boxes with random pastel tints and a shaded fog.
 *
 * Everything (boxes, borders, cloud fade, fog) is painted ONCE into a single canvas.
 * No SVG filters, no CSS masks, no animation, so the browser only has to show a plain bitmap.
 *
 * Usage:
 *   <FoggyGridBackground mode="less-light" seed={7}>
 *     <YourPage />
 *   </FoggyGridBackground>
 *
 * Inside a small container (not full page):
 *   <FoggyGridBackground fixed={false} className="min-h-0 h-64" />
 */
export default function FoggyGridBackground({
  children,
  mode = "less-light",
  cellSize = 14,
  seed = 7,
  className = "",
  fixed = true,
}: FoggyGridBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const cfg = MODES[mode];
    const cs = Math.max(4, cellSize);
    let timer: ReturnType<typeof setTimeout> | undefined;
    let lastW = 0;
    let lastH = 0;

    const draw = () => {
      const w = Math.round(canvas.clientWidth);
      const h = Math.round(canvas.clientHeight);
      if (!w || !h) return;

      // Skip tiny height changes (e.g. mobile address bar hiding) - nothing visible changes
      if (w === lastW && Math.abs(h - lastH) < 120) return;
      lastW = w;
      lastH = h;

      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);

      const rand = mulberry32(seed);
      const between = (r: [number, number]) => r[0] + rand() * (r[1] - r[0]);
      const fbm = makeFbm(seed + 101);

      // A small palette of colors, picked at random per box (avoids building a new color per box)
      const palette = Array.from(
        { length: 40 },
        () =>
          `hsl(${between(HUE_RANGE).toFixed(0)}, ${between(cfg.sat).toFixed(0)}%, ${between(cfg.light).toFixed(0)}%)`
      );

      const cols = Math.ceil(w / cs);
      const rows = Math.ceil(h / cs);

      // Border lines are grouped into 6 visibility levels, so we stroke only 5 paths in total
      const LEVELS = 5;
      const linePaths = Array.from({ length: LEVELS + 1 }, () => new Path2D());

      for (let y = 0; y < rows; y++) {
        const py = y * cs;
        for (let x = 0; x < cols; x++) {
          const px = x * cs;
          const cx = px + cs / 2;
          const cy = py + cs / 2;

          // How visible the grid is at this spot (faint floor + clear corners + cloud patches)
          const cloud = clamp01(fbm(cx / 312, cy / 200) * 2.6 - 0.75);
          const corner = cornerBoost(cx / w, cy / h);
          const vis = 1 - 0.7 * (1 - corner) * (1 - cloud);

          // Tinted box
          if (rand() <= cfg.fill) {
            const color = palette[(rand() * palette.length) | 0];
            const alpha = between(cfg.alpha);
            ctx.globalAlpha = alpha * vis;
            ctx.fillStyle = color;
            ctx.fillRect(px, py, cs, cs);
          }

          // Left + top border of this box (the neighbours draw the rest)
          const lvl = Math.round(vis * LEVELS);
          if (lvl > 0) {
            const p = linePaths[lvl];
            p.moveTo(px + 0.5, py);
            p.lineTo(px + 0.5, py + cs);
            p.moveTo(px, py + 0.5);
            p.lineTo(px + cs, py + 0.5);
          }
        }
      }

      ctx.strokeStyle = cfg.line;
      ctx.lineWidth = 1;
      for (let lvl = 1; lvl <= LEVELS; lvl++) {
        ctx.globalAlpha = lvl / LEVELS;
        ctx.stroke(linePaths[lvl]);
      }
      ctx.globalAlpha = 1;

      // Fog on top
      for (const layer of FOG_LAYERS) drawFog(ctx, w, h, fbm, layer);
    };

    // Redraw only after resizing stops
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(draw, 250);
    };

    draw();
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
    };
  }, [mode, cellSize, seed, fixed]);

  return (
    <div className={`relative min-h-screen w-full overflow-hidden bg-white ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden
        className={`pointer-events-none inset-0 h-full w-full ${fixed ? "fixed" : "absolute"}`}
      />

      {/* Page content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}