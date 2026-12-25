// Native WebGL2 GLSL ES 3.00 shaders for interactive 3D particle sculptures.
// Handles GPU-accelerated 3-phase curved morphing, cursor repulsion, radial
// tap ripples, technology subsystem highlights, and crisp antialiased depth shading.

export const PARTICLE_VERTEX_SHADER = `#version 300 es
precision highp float;

in vec3 aFromPos;
in vec3 aFromNorm;
in vec4 aFromMeta;

in vec3 aToPos;
in vec3 aToNorm;
in vec4 aToMeta;

in vec3 aSeed; // xy: swirl direction, z: per-particle stagger [0..1]

uniform float uMorph;          // 0..1 continuous morph progress
uniform float uAssemble;       // 0..1 initial entrance assembly
uniform float uTime;           // continuous elapsed seconds
uniform vec2 uRot;             // x: yaw, y: pitch (radians)
uniform vec2 uResolution;      // canvas pixel width, height
uniform float uDpr;            // devicePixelRatio cap
uniform vec2 uPointerNdc;      // cursor NDC [-1..1]
uniform float uPointerStrength;// 0..1 smoothly damped hover intensity
uniform vec2 uRippleNdc;       // click/tap origin NDC
uniform float uRippleAge;      // seconds since click (> 1.4 = inactive)
uniform float uHighlightTech;  // -1.0 none, or 0.0..4.0 hovered skill index

out vec3 vColor;
out float vAlpha;
out float vPulse;

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, s, -s, c);
}

vec3 paletteColor(float role) {
  // Warm Ivory (#FFF4DB) -> Signal Orange (#FF6825) -> Deep Copper (#B85324) -> Blueprint Steel (#7FB1CE)
  vec3 ivory  = vec3(0.996, 0.945, 0.845);
  vec3 orange = vec3(1.000, 0.420, 0.155);
  vec3 copper = vec3(0.765, 0.345, 0.155);
  vec3 steel  = vec3(0.510, 0.725, 0.855);

  if (role < 0.33) return mix(ivory, orange, role / 0.33);
  if (role < 0.66) return mix(orange, copper, (role - 0.33) / 0.33);
  return mix(copper, steel, (role - 0.66) / 0.34);
}

void main() {
  // 3-phase morph choreography with deterministic per-particle stagger:
  // Phase 1 (Release): outer loosening + copper ignition
  // Phase 2 (Transform): curved 3D helical arc (never collapses through center!)
  // Phase 3 (Assemble): crisp settle into target geometry
  float stagger = aSeed.z * 0.24;
  float localT = clamp((uMorph - stagger * 0.55) / (1.0 - 0.24 * 0.55), 0.0, 1.0);
  float smoothT = localT * localT * (3.0 - 2.0 * localT);

  // Curved trajectory offset peaks cleanly in mid-flight
  float arcBell = sin(smoothT * 3.14159265);
  vec3 delta = aToPos - aFromPos;
  vec3 swirlAxis = normalize(vec3(aSeed.x, aSeed.y, 0.45));
  vec3 arcOffset = cross(delta, swirlAxis) * (0.28 * arcBell)
                 + normalize(aFromPos + vec3(0.001)) * (0.14 * sin(min(1.0, uMorph * 1.45) * 3.14159265) * (1.0 - smoothT));

  vec3 pos = mix(aFromPos, aToPos, smoothT) + arcOffset;
  vec3 norm = normalize(mix(aFromNorm, aToNorm, smoothT) + vec3(0.0001));
  vec4 meta = mix(aFromMeta, aToMeta, smoothT);

  // Initial section entrance flowing assembly (1.0 when settled or reduced-motion)
  float asmBell = 1.0 - uAssemble;
  if (asmBell > 0.001) {
    float easedAsm = asmBell * asmBell;
    pos += swirlAxis * (easedAsm * 0.65) + normalize(pos + vec3(0.001)) * (easedAsm * 0.42);
  }

  // Subtle living harmonic drift along energy channels (kept very restrained)
  float breath = sin(uTime * 1.35 + aSeed.z * 6.2831) * 0.006 * (0.35 + meta.y * 0.65);
  pos += norm * breath;

  // Apply yaw (Y) then pitch (X) camera/object orientation
  mat2 yawM = rot2(uRot.x + arcBell * 0.22);
  mat2 pitchM = rot2(uRot.y);
  pos.xz = yawM * pos.xz;
  norm.xz = yawM * norm.xz;
  pos.yz = pitchM * pos.yz;
  norm.yz = pitchM * norm.yz;

  // Perspective projection (maintains true 1:1 aspect proportions at any width/height)
  float camDist = 3.55;
  float aspect = uResolution.x / max(1.0, uResolution.y);
  float fit = min(1.0, aspect);
  float fovScale = 1.84;
  float zCam = camDist - pos.z;
  float invZ = fovScale / max(0.7, zCam);

  vec2 ndc = vec2((pos.x * invZ * fit) / aspect, pos.y * invZ * fit);

  // Interactive local pointer repulsion in aspect-corrected screen space
  float hoverGlow = 0.0;
  if (uPointerStrength > 0.001) {
    vec2 diff = ndc - uPointerNdc;
    diff.x *= aspect;
    float dist = length(diff);
    float radius = 0.36;
    if (dist < radius) {
      float falloff = 1.0 - smoothstep(0.0, radius, dist);
      float push = falloff * falloff * uPointerStrength * 0.16;
      vec2 pushDir = dist > 0.001 ? diff / dist : vec2(aSeed.x, aSeed.y);
      ndc.x += (pushDir.x * push) / aspect;
      ndc.y += pushDir.y * push;
      zCam -= falloff * uPointerStrength * 0.18;
      hoverGlow = falloff * uPointerStrength;
    }
  }

  // Click / tap radial copper energy wave originating at actual interaction point
  float rippleGlow = 0.0;
  if (uRippleAge >= 0.0 && uRippleAge < 1.35) {
    vec2 rDiff = ndc - uRippleNdc;
    rDiff.x *= aspect;
    float rDist = length(rDiff);
    float waveFront = uRippleAge * 1.15;
    float ringBand = exp(-pow((rDist - waveFront) * 10.5, 2.0)) * (1.0 - uRippleAge / 1.35);
    vec2 rDir = rDist > 0.001 ? rDiff / rDist : vec2(0.0, 1.0);
    ndc.x += (rDir.x * ringBand * 0.045) / aspect;
    ndc.y += rDir.y * ringBand * 0.045;
    rippleGlow = ringBand;
  }

  // Travelling packet / electrical pulse along legitimate geometric pathPhase (meta.z)
  float packetWave = 0.0;
  if (meta.y > 0.7) {
    float phasePos = fract(meta.z - uTime * 0.36);
    packetWave = smoothstep(0.14, 0.0, abs(phasePos - 0.5));
  }

  // Technology hover highlight matching aToMeta.w (techGroup index 0..4)
  float techMatch = 0.0;
  if (uHighlightTech >= -0.5) {
    techMatch = 1.0 - smoothstep(0.15, 0.55, abs(aToMeta.w - uHighlightTech));
  }

  // Directional studio lighting + cool blueprint rim + depth attenuation
  vec3 keyDir = normalize(vec3(-0.48, 0.72, 0.64));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  float ndl = max(0.0, dot(norm, keyDir));
  float rim = pow(1.0 - abs(dot(norm, viewDir)), 2.4);
  float depthFactor = clamp((pos.z + 1.25) / 2.5, 0.0, 1.0);

  vec3 baseCol = paletteColor(meta.x);
  vec3 lit = baseCol * (0.42 + 0.58 * ndl)
           + vec3(0.42, 0.68, 0.90) * rim * 0.32
           + vec3(1.0, 0.48, 0.20) * (arcBell * 0.35 + hoverGlow * 0.52 + rippleGlow * 0.85)
           + vec3(1.0, 0.92, 0.78) * (packetWave * 0.72 + techMatch * 0.45);

  // Subtle darkening of far-side particles reinforces strong 3D volume
  lit *= mix(0.48, 1.08, depthFactor);

  // When a specific technology is hovered, gently highlight matching subsystem
  if (uHighlightTech >= -0.5) {
    lit = mix(lit * 0.68, mix(lit, vec3(1.0, 0.56, 0.26), 0.48), techMatch);
  }

  vColor = lit;
  vAlpha = clamp(mix(0.32, 0.96, depthFactor) + packetWave * 0.25 + hoverGlow * 0.2 + techMatch * 0.2, 0.2, 1.0);
  vPulse = max(packetWave, max(rippleGlow, techMatch * 0.8));

  float minDim = min(uResolution.x, uResolution.y);
  float basePt = clamp(minDim * 0.0052, 2.2 * uDpr, 4.4 * uDpr);
  float depthSize = mix(0.62, 1.38, depthFactor);
  float boost = 1.0 + packetWave * 0.55 + hoverGlow * 0.32 + rippleGlow * 0.45 + techMatch * 0.35;

  gl_Position = vec4(ndc, -pos.z * 0.42, 1.0);
  gl_PointSize = clamp(basePt * depthSize * boost, 1.8, 10.0);
}
`;

export const PARTICLE_FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec3 vColor;
in float vAlpha;
in float vPulse;

out vec4 fragColor;

void main() {
  vec2 c = gl_PointCoord - vec2(0.5);
  float d = length(c);
  if (d > 0.5) discard;

  // Sharp circular antialiased disc with luminous specular core
  float edge = 1.0 - smoothstep(0.30, 0.50, d);
  float core = 1.0 - smoothstep(0.0, 0.24, d);
  vec3 finalRgb = vColor + vec3(0.28, 0.24, 0.18) * core * (0.45 + vPulse * 0.55);

  fragColor = vec4(finalRgb, edge * vAlpha);
}
`;
