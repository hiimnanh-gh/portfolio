import { useEffect, useMemo, useRef } from "react";
import { formatTemplate } from "@/content";

const WIDTH = 560;
const HEIGHT = 315;

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Precomputes an anti-aliased sculptural studio still-life geometry buffer:
 * - Matte studio cyclorama & warm slate tabletop floor
 * - Acoustic guitar silhouette leaning behind the architectural column
 * - Fluted studio cylinder / lens monolith
 * - Polished ceramic gaffer lighting test sphere
 * Anti-aliased edge blending removes pixel stair-stepping while keeping
 * real-time relighting to ~3ms with ZERO idle RAF loops.
 */
function buildStudioGeometry() {
  const count = WIDTH * HEIGHT;
  const nx = new Float32Array(count);
  const ny = new Float32Array(count);
  const nz = new Float32Array(count);
  const ar = new Uint8Array(count);
  const ag = new Uint8Array(count);
  const ab = new Uint8Array(count);
  const spec = new Float32Array(count);
  const objMask = new Uint8Array(count); // 0=wall, 1=floor, 2=subject

  const floorY = 238;

  // Classic gaffer lighting sphere
  const spX = 218;
  const spY = 184;
  const spR = 62;

  // Sculpted fluted architectural column
  const colX0 = 304;
  const colX1 = 392;
  const colY0 = 74;
  const colY1 = 240;

  // Stylized acoustic guitar body leaning behind column
  const gLowerX = 416;
  const gLowerY = 197;
  const gLowerRx = 46;
  const gLowerRy = 50;
  const gUpperX = 406;
  const gUpperY = 138;
  const gUpperRx = 32;
  const gUpperRy = 35;

  function blendPixel(idx, alpha, pnx, pny, pnz, pr, pg, pb, pSpec, pTag) {
    const a = clamp01(alpha);
    if (a <= 0.001) return;
    if (a >= 0.999) {
      nx[idx] = pnx;
      ny[idx] = pny;
      nz[idx] = pnz;
      ar[idx] = pr;
      ag[idx] = pg;
      ab[idx] = pb;
      spec[idx] = pSpec;
      objMask[idx] = pTag;
      return;
    }
    const inv = 1 - a;
    const bnx = nx[idx] * inv + pnx * a;
    const bny = ny[idx] * inv + pny * a;
    const bnz = nz[idx] * inv + pnz * a;
    const len = Math.hypot(bnx, bny, bnz) || 1;
    nx[idx] = bnx / len;
    ny[idx] = bny / len;
    nz[idx] = bnz / len;
    ar[idx] = Math.round(ar[idx] * inv + pr * a);
    ag[idx] = Math.round(ag[idx] * inv + pg * a);
    ab[idx] = Math.round(ab[idx] * inv + pb * a);
    spec[idx] = spec[idx] * inv + pSpec * a;
    if (a > 0.45) objMask[idx] = pTag;
  }

  for (let y = 0; y < HEIGHT; y += 1) {
    for (let x = 0; x < WIDTH; x += 1) {
      const idx = y * WIDTH + x;

      // Studio cyclorama backdrop & matte tabletop floor
      if (y >= floorY) {
        const edgeMix = smoothstep(floorY, floorY + 2, y);
        nx[idx] = 0;
        ny[idx] = -0.96;
        nz[idx] = 0.28;
        ar[idx] = Math.round(42 + edgeMix * 12);
        ag[idx] = Math.round(38 + edgeMix * 10);
        ab[idx] = Math.round(48 + edgeMix * 10);
        spec[idx] = 0.18;
        objMask[idx] = 1;
      } else {
        nx[idx] = (x - WIDTH * 0.5) / (WIDTH * 1.9);
        ny[idx] = -0.05;
        nz[idx] = 0.96;
        ar[idx] = 36;
        ag[idx] = 34;
        ab[idx] = 44;
        spec[idx] = 0.04;
        objMask[idx] = 0;
      }

      // 1. Acoustic guitar silhouette with smooth anti-aliased edges
      const dxL = (x - gLowerX) / gLowerRx;
      const dyL = (y - gLowerY) / gLowerRy;
      const dL = Math.hypot(dxL, dyL);
      const dxU = (x - gUpperX) / gUpperRx;
      const dyU = (y - gUpperY) / gUpperRy;
      const dU = Math.hypot(dxU, dyU);
      const inNeck = x >= 398 && x <= 412 && y >= 40 && y <= 126;

      const alphaL = 1 - smoothstep(0.965, 1.02, dL);
      const alphaU = 1 - smoothstep(0.965, 1.02, dU);
      const gAlpha = inNeck ? 1 : Math.max(alphaL, alphaU);

      if (gAlpha > 0.01) {
        let gx;
        let gy = 0;
        let gz;
        if (alphaL >= alphaU && !inNeck) {
          gx = clamp01((dxL + 1) * 0.5) * 1.44 - 0.72;
          gy = Math.max(-0.55, Math.min(0.55, dyL * 0.55));
          gz = Math.sqrt(Math.max(0.08, 1 - gx * gx - gy * gy));
        } else if (!inNeck) {
          gx = clamp01((dxU + 1) * 0.5) * 1.44 - 0.72;
          gy = Math.max(-0.55, Math.min(0.55, dyU * 0.55));
          gz = Math.sqrt(Math.max(0.08, 1 - gx * gx - gy * gy));
        } else {
          gx = ((x - 405) / 8) * 0.52;
          gz = Math.sqrt(Math.max(0.1, 1 - gx * gx));
        }
        const holeDist = Math.hypot(x - 410, y - 168);
        const holeMix = 1 - smoothstep(11.5, 13.5, holeDist);
        const rBase = inNeck ? 118 : 182 * (1 - holeMix) + 22 * holeMix;
        const gBase = inNeck ? 86 : 112 * (1 - holeMix) + 16 * holeMix;
        const bBase = inNeck ? 66 : 76 * (1 - holeMix) + 18 * holeMix;
        blendPixel(idx, gAlpha, gx, gy, gz, rBase, gBase, bBase, inNeck ? 0.2 : 0.3 * (1 - holeMix), 2);
      }

      // 2. Sculpted fluted studio monolith with soft vertical edges
      if (x >= colX0 - 1 && x <= colX1 + 1 && y >= colY0 - 1 && y <= colY1 + 1) {
        const ax = smoothstep(colX0 - 1, colX0 + 0.8, x) * (1 - smoothstep(colX1 - 0.8, colX1 + 1, x));
        const ay = smoothstep(colY0 - 1, colY0 + 0.8, y) * (1 - smoothstep(colY1 - 0.8, colY1 + 1, y));
        const colAlpha = ax * ay;
        if (colAlpha > 0.01) {
          const u = Math.max(-0.99, Math.min(0.99, ((x - colX0) / (colX1 - colX0)) * 2 - 1));
          const cz = Math.sqrt(Math.max(0.05, 1 - u * u));
          const flute = Math.sin(u * Math.PI * 5) * 9;
          const capMix = 1 - smoothstep(colY0, colY0 + 7, y);
          blendPixel(
            idx,
            colAlpha,
            u,
            -0.48 * capMix,
            cz,
            Math.max(0, Math.min(255, 156 + flute)),
            Math.max(0, Math.min(255, 150 + flute)),
            Math.max(0, Math.min(255, 166 + flute)),
            0.34,
            2
          );
        }
      }

      // 3. Foreground gaffer matte-ceramic sphere with smooth analytical rim
      const sdx = (x - spX) / spR;
      const sdy = (y - spY) / spR;
      const sd = Math.hypot(sdx, sdy);
      const spAlpha = 1 - smoothstep(0.975, 1.015, sd);
      if (spAlpha > 0.01) {
        const clampedD2 = Math.min(0.985, sd * sd);
        const sz = Math.sqrt(Math.max(0.02, 1 - clampedD2));
        const len = Math.hypot(sdx, sdy, sz) || 1;
        blendPixel(idx, spAlpha, sdx / len, sdy / len, sz / len, 218, 208, 202, 0.46, 2);
      }
    }
  }

  return { nx, ny, nz, ar, ag, ab, spec, objMask };
}

export default function LightingScene({ lightingEval, framing, presetName, sceneAriaTemplate, simNotice }) {
  const canvasRef = useRef(null);
  const geom = useMemo(() => buildStudioGeometry(), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = ctx.createImageData(WIDTH, HEIGHT);
    const data = img.data;

    const { state, keyPower, fillPower, backPower, keyDir, keyRgb, rimRgb } = lightingEval;
    const [kx, ky, kz] = keyDir;
    const [kr, kg, kb] = keyRgb;
    const [rr, rg, rb] = rimRgb;

    const fx = -kx * 0.72;
    const fy = -0.22;
    const fz = 0.68;
    const fLen = Math.hypot(fx, fy, fz) || 1;
    const fnx = fx / fLen;
    const fny = fy / fLen;
    const fnz = fz / fLen;

    const hx = kx;
    const hy = ky;
    const hz = kz + 1;
    const hLen = Math.hypot(hx, hy, hz) || 1;
    const hnx = hx / hLen;
    const hny = hy / hLen;
    const hnz = hz / hLen;

    const shadowShiftX = -kx * 88;
    const { nx, ny, nz, ar, ag, ab, spec, objMask } = geom;

    for (let y = 0; y < HEIGHT; y += 1) {
      for (let x = 0; x < WIDTH; x += 1) {
        const idx = y * WIDTH + x;
        const p = idx * 4;
        const mx = nx[idx];
        const my = ny[idx];
        const mz = nz[idx];
        const tag = objMask[idx];

        let shadowFactor = 1;
        if (tag === 1 && keyPower > 0.01) {
          const sx1 = (x - (218 + shadowShiftX)) / 70;
          const sy1 = (y - 252) / 18;
          const sx2 = (x - (348 + shadowShiftX * 1.15)) / 58;
          const sy2 = (y - 249) / 16;
          const d1 = sx1 * sx1 + sy1 * sy1;
          const d2 = sx2 * sx2 + sy2 * sy2;
          if (d1 < 1) shadowFactor *= 0.24 + 0.76 * d1;
          if (d2 < 1) shadowFactor *= 0.28 + 0.72 * d2;
        }

        let lr = 0.055;
        let lg = 0.055;
        let lb = 0.068;

        if (keyPower > 0) {
          const ndl = Math.max(0, mx * kx + my * ky + mz * kz);
          const beamDist = Math.hypot((x - (280 + kx * 95)) / 320, (y - 158) / 215);
          const falloff = tag === 0 ? Math.max(0.18, 1 - beamDist * 0.72) : 1;
          const diff = ndl * keyPower * 1.36 * shadowFactor * falloff;
          const ndh = Math.max(0, mx * hnx + my * hny + mz * hnz);
          const sp = Math.pow(ndh, 26) * spec[idx] * keyPower * shadowFactor * 0.92;

          lr += (diff + sp) * (kr / 255);
          lg += (diff + sp) * (kg / 255);
          lb += (diff + sp) * (kb / 255);
        }

        if (fillPower > 0) {
          const ndf = Math.max(0, mx * fnx + my * fny + mz * fnz);
          const fillTerm = (0.28 + 0.72 * ndf) * fillPower * 0.72;
          lr += fillTerm * 0.84;
          lg += fillTerm * 0.9;
          lb += fillTerm * 1.02;
        }

        if (backPower > 0) {
          if (tag === 2) {
            const fresnel = Math.pow(Math.max(0, 1 - Math.max(0, mz)), 2.2);
            const rim = fresnel * backPower * 1.82;
            lr += rim * (rr / 255);
            lg += rim * (rg / 255);
            lb += rim * (rb / 255);
          } else if (tag === 0) {
            const haloD = Math.hypot((x - 310) / 195, (y - 166) / 122);
            const halo = Math.max(0, 1 - haloD) ** 2 * backPower * 0.58;
            lr += halo * (rr / 255);
            lg += halo * (rg / 255);
            lb += halo * (rb / 255);
          } else {
            const floorGlow = Math.max(0, 1 - Math.abs(x - 306) / 230) * backPower * 0.14;
            lr += floorGlow * (rr / 255);
            lg += floorGlow * (rg / 255);
            lb += floorGlow * (rb / 255);
          }
        }

        let r = ar[idx] * lr;
        let g = ag[idx] * lg;
        let b = ab[idx] * lb;

        r = (r / (r + 185)) * 285;
        g = (g / (g + 185)) * 285;
        b = (b / (b + 185)) * 285;

        if (state.monochrome) {
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const norm = clamp01(lum / 255);
          const curved = norm * norm * (3 - 2 * norm) * 255;
          r = curved;
          g = curved;
          b = curved;
        }

        data[p] = Math.max(0, Math.min(255, Math.round(r)));
        data[p + 1] = Math.max(0, Math.min(255, Math.round(g)));
        data[p + 2] = Math.max(0, Math.min(255, Math.round(b)));
        data[p + 3] = 255;
      }
    }

    ctx.putImageData(img, 0, 0);
  }, [geom, lightingEval]);

  const crop = framing?.cropPct ?? 0;

  return (
    <div className="cine-stage-frame" data-framing={framing?.id ?? "16:9"}>
      <canvas
        ref={canvasRef}
        width={WIDTH}
        height={HEIGHT}
        className="cine-stage-canvas"
        role="img"
        aria-label={formatTemplate(sceneAriaTemplate, { preset: presetName })}
      />

      <div className="cine-matte cine-matte--top" style={{ height: `${crop}%` }} aria-hidden="true" />
      <div className="cine-matte cine-matte--bottom" style={{ height: `${crop}%` }} aria-hidden="true" />

      <div className="cine-stage-meta tabular-nums-mono">
        <span>{framing?.label ?? "16:9"}</span>
        <span>{simNotice}</span>
      </div>
    </div>
  );
}
