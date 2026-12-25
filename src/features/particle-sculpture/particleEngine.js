import { buildAllShapes, getAdaptiveParticleCount } from "./particleShapes";
import { PARTICLE_FRAGMENT_SHADER, PARTICLE_VERTEX_SHADER } from "./particleShaders";

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Lightweight Canvas 2D fallback renderer for environments without WebGL2
 * or after an unrecoverable WebGL context loss.
 */
function createFallback2DEngine(canvas, initialShape) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const count = Math.min(2600, getAdaptiveParticleCount());
  const { shapes } = buildAllShapes(count);

  let fromShape = shapes[initialShape];
  let toShape = shapes[initialShape];
  const snapPos = new Float32Array(fromShape.positions);
  const snapMeta = new Float32Array(fromShape.meta);
  let activeMorph = 1;

  return {
    getRendererType: () => "canvas2d-fallback",
    getParticleCount: () => count,
    setTargetShape(index, immediate = false, currentMorph = 1) {
      const next = shapes[index] ?? shapes[0];
      if (immediate) {
        fromShape = next;
        toShape = next;
        activeMorph = 1;
        return;
      }
      const t = Math.max(0, Math.min(1, currentMorph));
      const s = t * t * (3 - 2 * t);
      for (let i = 0; i < count * 3; i += 1) {
        snapPos[i] = fromShape.positions[i] + (toShape.positions[i] - fromShape.positions[i]) * s;
      }
      for (let i = 0; i < count * 4; i += 1) {
        snapMeta[i] = fromShape.meta[i] + (toShape.meta[i] - fromShape.meta[i]) * s;
      }
      fromShape = { positions: snapPos, meta: snapMeta };
      toShape = next;
      activeMorph = 0;
    },
    resize(width, height, dpr) {
      const w = Math.max(1, Math.round(width * dpr));
      const h = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    },
    render(state) {
      const w = canvas.width;
      const h = canvas.height;
      if (w <= 0 || h <= 0) return;

      activeMorph = state.morph;
      const s = activeMorph * activeMorph * (3 - 2 * activeMorph);
      const ca = Math.cos(state.yaw);
      const sa = Math.sin(state.yaw);
      const cb = Math.cos(state.pitch);
      const sb = Math.sin(state.pitch);
      const scale = Math.min(w, h) * 0.44;
      const cx = w * 0.5;
      const cy = h * 0.5;

      ctx.clearRect(0, 0, w, h);
      const fp = fromShape.positions;
      const tp = toShape.positions;
      const tm = toShape.meta;

      for (let i = 0; i < count; i += 1) {
        const i3 = i * 3;
        const px = fp[i3] + (tp[i3] - fp[i3]) * s;
        const py = fp[i3 + 1] + (tp[i3 + 1] - fp[i3 + 1]) * s;
        const pz = fp[i3 + 2] + (tp[i3 + 2] - fp[i3 + 2]) * s;

        const rx = px * ca + pz * sa;
        const rz1 = -px * sa + pz * ca;
        const ry = py * cb - rz1 * sb;
        const rz = py * sb + rz1 * cb;

        const persp = 3.2 / Math.max(0.9, 3.5 - rz);
        const sx = cx + rx * scale * persp;
        const sy = cy - ry * scale * persp;
        const depth = Math.max(0, Math.min(1, (rz + 1.2) / 2.4));
        const rad = Math.max(1.1, (1.2 + depth * 1.5) * state.dpr * 0.72);
        const role = tm[i * 4];

        ctx.globalAlpha = 0.25 + depth * 0.68;
        ctx.fillStyle = role > 0.22 && role < 0.72 ? "#ff6825" : role >= 0.72 ? "#84b6d4" : "#fff4db";
        ctx.beginPath();
        ctx.arc(sx, sy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    },
    dispose() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    },
  };
}

/**
 * Primary native WebGL2 GPU particle sculpture renderer.
 * Uses pre-allocated GPU VBOs and a single drawArrays(GL_POINTS) call per frame.
 */
export function createParticleEngine(canvas, { initialShape = 0 } = {}) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    depth: true,
    powerPreference: "low-power",
    preserveDrawingBuffer: false,
  });

  if (!gl) {
    return createFallback2DEngine(canvas, initialShape);
  }

  const vs = compileShader(gl, gl.VERTEX_SHADER, PARTICLE_VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, PARTICLE_FRAGMENT_SHADER);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return createFallback2DEngine(canvas, initialShape);
  }

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return createFallback2DEngine(canvas, initialShape);
  }

  const count = getAdaptiveParticleCount();
  const { shapes, seeds } = buildAllShapes(count);

  // Reusable typed arrays for interruptible mid-flight morph snapshots (zero GC per transition)
  const snapPos = new Float32Array(count * 3);
  const snapNorm = new Float32Array(count * 3);
  const snapMeta = new Float32Array(count * 4);

  let fromData = {
    positions: shapes[initialShape].positions,
    normals: shapes[initialShape].normals,
    meta: shapes[initialShape].meta,
  };
  let toData = shapes[initialShape];

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  function createAttrBuffer(name, size, data, usage) {
    const loc = gl.getAttribLocation(program, name);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, usage);
    if (loc >= 0) {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    }
    return buf;
  }

  const bufFromPos = createAttrBuffer("aFromPos", 3, fromData.positions, gl.DYNAMIC_DRAW);
  const bufFromNorm = createAttrBuffer("aFromNorm", 3, fromData.normals, gl.DYNAMIC_DRAW);
  const bufFromMeta = createAttrBuffer("aFromMeta", 4, fromData.meta, gl.DYNAMIC_DRAW);

  const bufToPos = createAttrBuffer("aToPos", 3, toData.positions, gl.DYNAMIC_DRAW);
  const bufToNorm = createAttrBuffer("aToNorm", 3, toData.normals, gl.DYNAMIC_DRAW);
  const bufToMeta = createAttrBuffer("aToMeta", 4, toData.meta, gl.DYNAMIC_DRAW);

  const bufSeed = createAttrBuffer("aSeed", 3, seeds, gl.STATIC_DRAW);
  const allBuffers = [bufFromPos, bufFromNorm, bufFromMeta, bufToPos, bufToNorm, bufToMeta, bufSeed];

  gl.bindVertexArray(null);

  const uMorph = gl.getUniformLocation(program, "uMorph");
  const uAssemble = gl.getUniformLocation(program, "uAssemble");
  const uTime = gl.getUniformLocation(program, "uTime");
  const uRot = gl.getUniformLocation(program, "uRot");
  const uResolution = gl.getUniformLocation(program, "uResolution");
  const uDpr = gl.getUniformLocation(program, "uDpr");
  const uPointerNdc = gl.getUniformLocation(program, "uPointerNdc");
  const uPointerStrength = gl.getUniformLocation(program, "uPointerStrength");
  const uRippleNdc = gl.getUniformLocation(program, "uRippleNdc");
  const uRippleAge = gl.getUniformLocation(program, "uRippleAge");
  const uHighlightTech = gl.getUniformLocation(program, "uHighlightTech");

  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  function uploadBuffer(buf, data) {
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
  }

  let disposed = false;

  return {
    getRendererType: () => "webgl2",
    getParticleCount: () => count,

    setTargetShape(index, immediate = false, currentMorph = 1) {
      if (disposed) return;
      const next = shapes[index] ?? shapes[0];

      if (immediate) {
        fromData = next;
        toData = next;
        uploadBuffer(bufFromPos, next.positions);
        uploadBuffer(bufFromNorm, next.normals);
        uploadBuffer(bufFromMeta, next.meta);
        uploadBuffer(bufToPos, next.positions);
        uploadBuffer(bufToNorm, next.normals);
        uploadBuffer(bufToMeta, next.meta);
        return;
      }

      // Compute exact mid-flight interpolated state so rapid switches never snap back!
      const m = Math.max(0, Math.min(1, currentMorph));
      if (m >= 0.999) {
        snapPos.set(toData.positions);
        snapNorm.set(toData.normals);
        snapMeta.set(toData.meta);
      } else {
        const fp = fromData.positions;
        const tp = toData.positions;
        const fn = fromData.normals;
        const tn = toData.normals;
        const fm = fromData.meta;
        const tm = toData.meta;
        for (let i = 0; i < count; i += 1) {
          const stagger = seeds[i * 3 + 2] * 0.24;
          const localT = Math.max(0, Math.min(1, (m - stagger * 0.55) / (1 - 0.24 * 0.55)));
          const s = localT * localT * (3 - 2 * localT);
          const i3 = i * 3;
          const i4 = i * 4;
          snapPos[i3] = fp[i3] + (tp[i3] - fp[i3]) * s;
          snapPos[i3 + 1] = fp[i3 + 1] + (tp[i3 + 1] - fp[i3 + 1]) * s;
          snapPos[i3 + 2] = fp[i3 + 2] + (tp[i3 + 2] - fp[i3 + 2]) * s;
          snapNorm[i3] = fn[i3] + (tn[i3] - fn[i3]) * s;
          snapNorm[i3 + 1] = fn[i3 + 1] + (tn[i3 + 1] - fn[i3 + 1]) * s;
          snapNorm[i3 + 2] = fn[i3 + 2] + (tn[i3 + 2] - fn[i3 + 2]) * s;
          snapMeta[i4] = fm[i4] + (tm[i4] - fm[i4]) * s;
          snapMeta[i4 + 1] = fm[i4 + 1] + (tm[i4 + 1] - fm[i4 + 1]) * s;
          snapMeta[i4 + 2] = fm[i4 + 2] + (tm[i4 + 2] - fm[i4 + 2]) * s;
          snapMeta[i4 + 3] = fm[i4 + 3] + (tm[i4 + 3] - fm[i4 + 3]) * s;
        }
      }

      fromData = { positions: snapPos, normals: snapNorm, meta: snapMeta };
      toData = next;

      uploadBuffer(bufFromPos, snapPos);
      uploadBuffer(bufFromNorm, snapNorm);
      uploadBuffer(bufFromMeta, snapMeta);
      uploadBuffer(bufToPos, next.positions);
      uploadBuffer(bufToNorm, next.normals);
      uploadBuffer(bufToMeta, next.meta);
    },

    resize(width, height, dpr) {
      if (disposed) return;
      const w = Math.max(1, Math.round(width * dpr));
      const h = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    },

    render(state) {
      if (disposed || canvas.width <= 0 || canvas.height <= 0) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindVertexArray(vao);

      gl.uniform1f(uMorph, state.morph);
      gl.uniform1f(uAssemble, state.assemble);
      gl.uniform1f(uTime, state.time);
      gl.uniform2f(uRot, state.yaw, state.pitch);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uDpr, state.dpr);
      gl.uniform2f(uPointerNdc, state.pointerX, state.pointerY);
      gl.uniform1f(uPointerStrength, state.pointerStrength);
      gl.uniform2f(uRippleNdc, state.rippleX, state.rippleY);
      gl.uniform1f(uRippleAge, state.rippleAge);
      gl.uniform1f(uHighlightTech, state.highlightTech);

      gl.drawArrays(gl.POINTS, 0, count);
      gl.bindVertexArray(null);
    },

    dispose() {
      if (disposed) return;
      disposed = true;
      if (gl.isContextLost()) return;
      for (const buf of allBuffers) gl.deleteBuffer(buf);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
