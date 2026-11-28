"use client";

import React, { useEffect, useRef } from "react";

// Classic 4x4 Bayer ordered dithering matrix normalized to [0..1)
const BAYER_4X4 = [
  0 / 16, 8 / 16, 2 / 16, 10 / 16,
  12 / 16, 4 / 16, 14 / 16, 6 / 16,
  3 / 16, 11 / 16, 1 / 16, 9 / 16,
  15 / 16, 7 / 16, 13 / 16, 5 / 16,
];

// Tight retro 16-bit pixel palettes [R, G, B] matching zickrian.dev's crisp Earth look
const OCEAN_PALETTE: [number, number, number][] = [
  [13, 36, 96],   // dark edge ocean
  [24, 72, 160],  // deep cobalt blue
  [35, 104, 206], // rich bright ocean blue
  [48, 132, 232], // sunlit sky-cobalt ocean
];

const LAND_PALETTE: [number, number, number][] = [
  [24, 62, 46],   // deep muted forest
  [38, 92, 62],   // calm pine green
  [58, 122, 76],  // muted earth green
  [84, 146, 92],  // soft sage highlight
];

const DESERT_PALETTE: [number, number, number][] = [
  [130, 106, 56],
  [172, 142, 74],
  [210, 178, 98],
];

const CLOUD_PALETTE: [number, number, number][] = [
  [170, 194, 224], // cloud shadow
  [222, 236, 250], // light cloud
  [255, 255, 255], // crisp white cloud
];

// Horizontal pixel-art satellite sprite (15x9) — oriented parallel to Earth's horizon
// Rotated smoothly in 2D along Earth's circular rim so its dish always points toward Earth!
// . = transparent, B = solar blue, L = solar highlight, D = solar dark
// G = gold body, Y = gold highlight, S = silver/white dish, W = bright glint
const SATELLITE_SPRITE = [
  "......SSS......",
  ".BBBB.GYG.BBBB.",
  "BLBBLBGGGBLBBLB",
  "BBBLBBGGGBBBLBB",
  ".DDDD.SWS.DDDD.",
  ".......S.......",
  "......SWS......",
];

const SATELLITE_COLORS: Record<string, string> = {
  B: "#2563eb",
  L: "#60a5fa",
  D: "#1e3a8a",
  G: "#d97706",
  Y: "#fde047",
  S: "#cbd5e1",
  W: "#ffffff",
};

function hash2(ix: number, iy: number, periodX: number, seed: number): number {
  const wx = ((ix % periodX) + periodX) % periodX;
  let n = Math.imul(wx, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function tileableNoise(x: number, y: number, periodX: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy, periodX, seed);
  const b = hash2(ix + 1, iy, periodX, seed);
  const c = hash2(ix, iy + 1, periodX, seed);
  const d = hash2(ix + 1, iy + 1, periodX, seed);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbmTileable(u: number, v: number, baseFreqX: number, baseFreqY: number, seed: number): number {
  let sum = 0;
  let amp = 0.55;
  let freqX = baseFreqX;
  let freqY = baseFreqY;
  for (let oct = 0; oct < 4; oct++) {
    sum += tileableNoise(u * freqX, v * freqY, freqX, seed + oct * 31) * amp;
    freqX *= 2;
    freqY *= 2;
    amp *= 0.5;
  }
  return sum;
}

// World continents [lonDeg, latDeg, radLon, radLat, weight, isArid]
const CONTINENT_BLOBS: [number, number, number, number, number, boolean][] = [
  // Southeast Asia & Indonesia
  [102, 16, 12, 12, 0.95, false],
  [101, 2, 11, 5, 0.88, false],
  [114, 1, 8, 7, 0.92, false],
  [111, -7, 10, 3.2, 0.85, false],
  [121, -2, 5.5, 5.5, 0.82, false],
  [137, -5, 11, 5.5, 0.9, false],
  [122, 13, 5, 7, 0.82, false],

  // East & South Asia + Eurasia
  [112, 34, 24, 15, 1.05, false],
  [78, 22, 13, 14, 0.95, false],
  [85, 54, 48, 16, 1.05, false],
  [22, 50, 22, 13, 0.95, false],
  [46, 26, 15, 11, 0.9, true],
  [139, 36, 5, 8, 0.8, false],

  // Australia
  [134, -25, 19, 12, 1.0, true],

  // Africa
  [17, 16, 24, 14, 1.05, true],
  [26, -8, 16, 18, 1.0, false],
  [47, -19, 4.5, 7, 0.8, false],

  // North & South America
  [-102, 46, 32, 18, 1.05, false],
  [-102, 23, 12, 11, 0.9, true],
  [-42, 72, 16, 8, 0.95, false],
  [-60, -8, 18, 16, 1.05, false],
  [-66, -30, 10, 18, 0.95, false],
];

function buildWorldMaps(mapW: number, mapH: number) {
  const surface = new Uint8Array(mapW * mapH);
  const elevation = new Uint8Array(mapW * mapH);
  const clouds = new Uint8Array(mapW * mapH);

  for (let y = 0; y < mapH; y++) {
    const v = y / mapH;
    const lat = 90 - v * 180;

    for (let x = 0; x < mapW; x++) {
      const u = x / mapW;
      const lon = u * 360 - 180;

      let landScore = 0;
      let aridScore = 0;
      for (let i = 0; i < CONTINENT_BLOBS.length; i++) {
        const [bLon, bLat, rLon, rLat, weight, isArid] = CONTINENT_BLOBS[i];
        let dLon = Math.abs(lon - bLon);
        if (dLon > 180) dLon = 360 - dLon;
        const dLat = lat - bLat;
        const dist2 = (dLon * dLon) / (rLon * rLon) + (dLat * dLat) / (rLat * rLat);
        if (dist2 < 1.8) {
          const val = Math.exp(-dist2 * 1.45) * weight;
          if (val > landScore) landScore = val;
          if (isArid && val > aridScore) aridScore = val;
        }
      }

      const coastNoise = fbmTileable(u, v, 10, 5, 42);
      const combined = landScore + (coastNoise - 0.48) * 0.5;

      const idx = y * mapW + x;
      if (combined > 0.49) {
        surface[idx] = aridScore > 0.58 && coastNoise > 0.44 ? 2 : 1;
        elevation[idx] = Math.min(255, Math.floor(((combined - 0.49) / 0.6) * 255));
      } else {
        surface[idx] = 0;
        elevation[idx] = Math.min(255, Math.floor((combined / 0.49) * 255));
      }

      // Crisp horizontal wispy pixel cloud bands
      const cloudNoise =
        fbmTileable(u, v * 2.2, 5, 9, 137) * 0.72 +
        fbmTileable(u * 2, v * 3.0, 10, 14, 271) * 0.28;
      const latMask = 1 - Math.abs(lat) / 130;
      const cVal = cloudNoise * latMask;
      clouds[idx] = cVal > 0.55 ? Math.min(255, Math.floor(((cVal - 0.55) / 0.22) * 255)) : 0;
    }
  }

  return { surface, elevation, clouds };
}

export function PixelEarthBanner() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Low-res retro pixel-art canvas scaled cleanly with image-rendering: pixelated
    const W = 272;
    const H = 104;
    canvas.width = W;
    canvas.height = H;

    const MAP_W = 256;
    const MAP_H = 128;
    const { surface, elevation, clouds } = buildWorldMaps(MAP_W, MAP_H);

    // 2D Circular Earth Dome centered below bottom edge (matches zickrian.dev's curve)
    const cx = W * 0.5;
    const radius = W * 0.58;
    const cy = H + radius * 0.52;

    // Precompute flat 2D horizontal-spinning sphere LUT (tilt = 0 so it rotates cleanly left->right)
    const pixelCount = W * H;
    const pixelKind = new Uint8Array(pixelCount); // 0=space, 1=earth, 2=atmosphere rim
    const mapYTable = new Uint8Array(pixelCount);
    const lonBaseTable = new Float32Array(pixelCount);
    const shadeTable = new Float32Array(pixelCount);
    const dawnTable = new Float32Array(pixelCount);

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const idx = y * W + x;
        const dx = (x - cx) / radius;
        const dy = (y - cy) / radius;
        const r2 = dx * dx + dy * dy;

        if (r2 <= 1.0) {
          pixelKind[idx] = 1;
          const nz = Math.sqrt(1 - r2);

          // Upright cylindrical-spherical mapping (clean horizontal 2D-like spin!)
          const lat = Math.asin(Math.max(-1, Math.min(1, -dy)));
          const lon = Math.atan2(dx, nz);

          // Shift vertical band slightly so tropical/Indonesia & mid-latitudes fill the visible dome
          const v = 0.5 - (lat - 0.52) / Math.PI;
          mapYTable[idx] = Math.max(0, Math.min(MAP_H - 1, Math.floor(v * MAP_H)));
          lonBaseTable[idx] = (lon / (Math.PI * 2) + 1) % 1;

          // Bright top-center sunlit illumination with smooth darkening toward left & right edges
          const edgeDark = Math.pow(nz, 0.42);
          const topLift = Math.max(0, -dy) * 0.35;
          shadeTable[idx] = Math.min(1, Math.max(0.08, edgeDark * 0.85 + topLift));

          // Subtle warm sunrise rim on the far left edge
          const rimProx = Math.max(0, 1 - nz * 2.5);
          dawnTable[idx] = dx < -0.42 ? rimProx * Math.min(1, (-dx - 0.42) * 2.6) : 0;
        } else if (r2 <= 1.036) {
          pixelKind[idx] = 2;
          dawnTable[idx] = dx < -0.45 ? Math.min(1, (-dx - 0.45) * 2.6) : 0;
          shadeTable[idx] = Math.max(0, 1 - (Math.sqrt(r2) - 1) / 0.018);
        }
      }
    }

    const imageData = ctx.createImageData(W, H);
    const data = imageData.data;

    // Start centered over Indonesia / Southeast Asia
    let earthRot = 0.82;
    let cloudRot = 0.32;

    // Pure 2D circular satellite orbit strictly ABOVE Earth's outer rim!
    // Angle 0 = dead top center (12 o'clock), negative = left arc, positive = right arc
    // Starts at +0.26 rad (just right of top center, exactly like zickrian.dev!)
    let satAngle = 0.26;
    const SAT_ORBIT_RADIUS = radius + 10.5;
    // Sweep range: visible arc goes from roughly -1.05 rad (left corner) to +1.05 rad (right corner)
    // Full 2D circular revolution around (cx, cy) so it smoothly exits right, orbits below, and re-enters left!

    const drawSatellite2D = (angle: number) => {
      const sx = cx + Math.sin(angle) * SAT_ORBIT_RADIUS;
      const sy = cy - Math.cos(angle) * SAT_ORBIT_RADIUS;

      // Skip drawing when below the visible banner area (orbiting around the bottom of the circle)
      if (sy > H + 16 || sx < -20 || sx > W + 20) return;

      const rows = SATELLITE_SPRITE.length;
      const cols = SATELLITE_SPRITE[0].length;
      const halfW = cols / 2;
      const halfH = rows / 2;

      ctx.save();
      ctx.translate(Math.round(sx), Math.round(sy));
      // Tilt satellite in 2D so solar panels stay tangent to the curved Earth rim
      ctx.rotate(angle);

      for (let r = 0; r < rows; r++) {
        const line = SATELLITE_SPRITE[r];
        for (let c = 0; c < cols; c++) {
          const ch = line[c];
          if (ch === ".") continue;
          ctx.fillStyle = SATELLITE_COLORS[ch];
          ctx.fillRect(Math.round(c - halfW), Math.round(r - halfH), 1, 1);
        }
      }

      ctx.restore();
    };

    const renderFrame = () => {
      // Transparent space sky so dense SpaceBackground stars & asteroids shine through seamlessly
      data.fill(0);

      for (let y = 0; y < H; y++) {
        const bayerRow = (y & 3) * 4;
        for (let x = 0; x < W; x++) {
          const idx = y * W + x;
          const kind = pixelKind[idx];
          if (kind === 0) continue;

          const p = idx * 4;
          const bayer = BAYER_4X4[bayerRow + (x & 3)];

          if (kind === 2) {
            const intensity = shadeTable[idx];
            if (intensity + bayer * 0.5 > 0.45) {
              const dawn = dawnTable[idx];
              if (dawn > 0.35) {
                data[p] = 251;
                data[p + 1] = 162;
                data[p + 2] = 72;
              } else {
                data[p] = 86;
                data[p + 1] = 196;
                data[p + 2] = 255;
              }
              data[p + 3] = 240;
            }
            continue;
          }

          const my = mapYTable[idx];
          const uSurf = (lonBaseTable[idx] + earthRot) % 1;
          const mxSurf = Math.floor(uSurf * MAP_W) & (MAP_W - 1);
          const sIdx = my * MAP_W + mxSurf;

          const uCloud = (lonBaseTable[idx] + cloudRot) % 1;
          const mxCloud = Math.floor(uCloud * MAP_W) & (MAP_W - 1);
          const cloudVal = clouds[my * MAP_W + mxCloud];

          const shade = shadeTable[idx];
          const dawn = dawnTable[idx];
          let rgb: [number, number, number];

          if (cloudVal > 42 && cloudVal / 255 + bayer * 0.4 > 0.46) {
            const t = Math.min(0.999, Math.max(0, shade * 0.85 + 0.15)) * (CLOUD_PALETTE.length - 1);
            const ci = Math.min(CLOUD_PALETTE.length - 1, Math.floor(t + bayer));
            rgb = CLOUD_PALETTE[ci];
          } else {
            const surfType = surface[sIdx];
            if (surfType === 0) {
              const t = shade * (OCEAN_PALETTE.length - 1);
              const oi = Math.min(OCEAN_PALETTE.length - 1, Math.floor(t + bayer));
              rgb = OCEAN_PALETTE[oi];
            } else if (surfType === 2) {
              const elevBoost = (elevation[sIdx] / 255) * 0.2;
              const t = Math.min(0.999, shade + elevBoost) * (DESERT_PALETTE.length - 1);
              const di = Math.min(DESERT_PALETTE.length - 1, Math.floor(t + bayer));
              rgb = DESERT_PALETTE[di];
            } else {
              const elevBoost = (elevation[sIdx] / 255) * 0.24;
              const t = Math.min(0.999, shade + elevBoost) * (LAND_PALETTE.length - 1);
              const li = Math.min(LAND_PALETTE.length - 1, Math.floor(t + bayer));
              rgb = LAND_PALETTE[li];
            }
          }

          if (dawn > 0.25 && dawn + bayer * 0.45 > 0.56) {
            data[p] = Math.min(255, rgb[0] + 125);
            data[p + 1] = Math.min(255, rgb[1] + 58);
            data[p + 2] = Math.max(0, rgb[2] - 45);
          } else {
            data[p] = rgb[0];
            data[p + 1] = rgb[1];
            data[p + 2] = rgb[2];
          }
          data[p + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);

      // Draw 2D satellite strictly outside & above Earth's curved rim
      drawSatellite2D(satAngle);
    };

    renderFrame();

    if (prefersReducedMotion) return;

    let animationId = 0;
    let lastTime = performance.now();
    let frameAccum = 0;
    const FRAME_INTERVAL = 1000 / 24;

    const loop = (now: number) => {
      const dt = Math.min(100, now - lastTime);
      lastTime = now;

      if (!document.hidden) {
        frameAccum += dt;
        if (frameAccum >= FRAME_INTERVAL) {
          const stepSec = frameAccum / 1000;
          frameAccum = 0;

          // Smooth horizontal Earth rotation + drifting clouds
          earthRot = (earthRot - stepSec * 0.015 + 1) % 1;
          cloudRot = (cloudRot - stepSec * 0.02 + 1) % 1;

          // 2D circular satellite orbit strictly above Earth's rim (left -> top -> right -> loop)
          satAngle += stepSec * 0.16;
          if (satAngle > 1.25) {
            satAngle = -1.25;
          }

          renderFrame();
        }
      }

      animationId = window.requestAnimationFrame(loop);
    };

    animationId = window.requestAnimationFrame(loop);
    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      className="h-52 sm:h-60 w-full relative overflow-hidden bg-transparent select-none"
      aria-label="Animated retro pixel-art planet Earth with a 2D orbiting satellite above the horizon"
      role="img"
    >
      <canvas
        ref={canvasRef}
        data-preserve-color="true"
        className="w-full h-full block"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}
