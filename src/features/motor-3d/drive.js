// Axis of the drive is +Z. Distances are model units, not manufacturing dimensions.
const TAU = Math.PI * 2;
const silver = [0.83, 0.86, 0.89];
const steel = [0.41, 0.45, 0.49];
const carbon = [0.105, 0.125, 0.142];
const rubber = [0.035, 0.04, 0.046];
const enamel = [1, 0.245, 0.036];
const copper = [0.96, 0.47, 0.18];

function driveMesh() {
  const vertices = [];
  const indices = [];
  // Keep one GPU buffer. Each inspection view draws a contiguous index range.
  const parts = {};
  function beginPart(key, center, scale) {
    parts[key] = { first: indices.length, center, scale };
  }
  let shift = 0;
  let spin = 0;

  // Revolve a closed cross-section. Duplicate the vertices at each bevel so
  // the caps stay planar and the cylindrical walls take smooth reflections.
  function lathe(profile, material, segments = 96, x = 0, y = 0, angle = 0, arc = TAU) {
    const section = segments + 1;
    const start = vertices.length / 11;
    for (let j = 0; j < profile.length; j++) {
      const [r,z] = profile[j];
      const [r2,z2] = profile[(j + 1) % profile.length];
      const length = Math.hypot(r2 - r, z2 - z);
      const nr = (z2 - z) / length;
      const nz = (r - r2) / length;
      for (let i = 0; i <= segments; i++) {
        const a = angle + i * arc / segments;
        const c = Math.cos(a), s = Math.sin(a);
        const k = vertices.length / 11;
        for (const [radius, depth] of [[r,z],[r2,z2]]) {
          vertices.push(x + radius*c, y + radius*s, depth, nr*c, nr*s, nz, ...material, shift, spin);
        }
        if (i) indices.push(k-2, k, k-1, k, k+1, k-1);
      }
    }
    if (arc < TAU) {
      for (const side of [0,segments]) {
        const end = vertices.length / 11;
        const a = angle + side * arc / segments;
        const sign = side ? 1 : -1;
        for (let j = 0; j < profile.length; j++) {
          const k = (start + (j * section + side) * 2) * 11;
          vertices.push(vertices[k], vertices[k+1], vertices[k+2], -sign*Math.sin(a), sign*Math.cos(a), 0, ...material, shift, spin);
          if (j > 1) indices.push(end, end+j-1, end+j);
        }
      }
    }
  }

  function ring(hole, radius, z, depth, material, bevel = 0.01, ...args) {
    const b = Math.min(bevel, (radius-hole)*0.36, depth*0.4);
    const lo = z - depth/2, hi = z + depth/2;
    lathe([[radius-b,lo],[radius,lo+b],[radius,hi-b],[radius-b,hi],
      [hole+b,hi],[hole,hi-b],[hole,lo+b],[hole+b,lo]], material, ...args);
  }

  function repeat(n, fn) {
    for (let i = 0; i < n; i++) fn(TAU * i / n, i);
  }

  function bolts(radius, z, n, size) {
    repeat(n, a => {
      const x = Math.cos(a)*radius, y = Math.sin(a)*radius;
      ring(0, size*1.24, z, 0.018, rubber, 0.005, 18, x, y);
      ring(size*0.51, size, z+0.012, 0.035, steel, 0.008, 24, x, y);
      ring(0, size*0.55, z+0.02, 0.009, rubber, 0.002, 6, x, y, a);
    });
  }

  // Rear cooling jacket, ribs and indexing marks.
  beginPart("rear", -0.82, 0.78);
  shift = -1.9;
  ring(0.23, 0.88, -0.84, 0.43, carbon, 0.06);
  ring(0.28, 0.94, -0.68, 0.105, steel, 0.02);
  ring(0.28, 0.66, -0.62, 0.08, rubber);
  ring(0.22, 0.42, -0.59, 0.10, silver);
  for (let i = 0; i < 5; i++) ring(0.87,0.98,-1.01+i*0.064,0.032,carbon);
  ring(0.87,0.95,-0.72,0.025,enamel);
  bolts(0.79,-0.625,12,0.052);

  // Insulated windings around separate laminated stator teeth.
  beginPart("stator", -0.4, 0.84);
  shift = -0.95;
  ring(0.77,0.915,-0.405,0.32,steel,0.02);
  repeat(18, a => {
    const sector = [8,0,0,a-0.135,0.27];
    // Recess the core on both sides so its end faces never coincide with the winding.
    ring(0.43,0.84,-0.4,0.35,carbon,0.015,8,0,0,a-0.125,0.25);
    for (let j=0; j<8; j++) {
      const r = 0.485 + j*0.047;
      ring(r,r+0.044,-0.4,0.47 - Math.abs(3.5-j)*0.013,copper,0.016,...sector);
    }
  });

  // Mid-body: orange cast shell with milled, interrupted radial vents.
  beginPart("shell", 0.04, 0.78);
  shift = 0;
  ring(0.69,0.97,0.04,0.37,enamel,0.036);
  ring(0.959,0.983,-0.078,0.032,carbon);
  ring(0.8,0.99,0.203,0.052,enamel);
  ring(0.716,0.745,0.22,0.018,silver);
  repeat(36, (a,i) => {
    ring(0.965,0.978,0.048, i%3 === 0 ? 0.18 : 0.10,carbon,0.004,3,0,0,a,0.052);
  });
  bolts(0.866,0.229,12,0.044);

  // Rotor / splined shaft.
  beginPart("rotor", 0.27, 1.12);
  shift = 0.8;
  spin = 1;
  ring(0.09,0.18,0.27,1.18,silver,0.018);
  ring(0.18,0.48,0.315,0.148,carbon,0.022);
  repeat(28,a => ring(0.47,0.554,0.315,0.14,steel,0.009,3,0,0,a,0.133));
  ring(0.21,0.424,0.399,0.04,silver);
  ring(0.29,0.315,0.423,0.012,carbon);
  bolts(0.359,0.421,8,0.025);

  // Front bearing, polished flange and encoder ring.
  beginPart("bearing", 0.59, 0.78);
  shift = 1.55;
  spin = 0;
  ring(0.22,0.945,0.545,0.205,carbon,0.046);
  ring(0.29,0.898,0.648,0.05,silver);
  ring(0.30,0.585,0.674,0.026,steel);
  ring(0.28,0.49,0.695,0.024,rubber);
  ring(0.212,0.37,0.725,0.084,silver,0.015);
  ring(0.64,0.659,0.674,0.012,carbon);
  ring(0.91,0.98,0.56,0.075,enamel);
  bolts(0.777,0.672,10,0.067);
  repeat(60,(a,i) => ring(i%5===0 ? 0.52 : 0.555,0.578,0.689,0.008,carbon,0.002,2,0,0,a,0.02));

  beginPart("hub", 0.94, 1.95);
  shift = 2.14;
  spin = 1;
  ring(0.148,0.39,0.833,0.109,enamel,0.02);
  ring(0.083,0.242,0.899,0.098,steel);
  ring(0.052,0.151,1.026,0.22,silver);
  ring(0,0.056,1.11,0.01,rubber,0.004,6);
  bolts(0.305,0.886,6,0.035);
  const ranges = Object.values(parts);
  ranges.forEach((part, i) => {
    part.count = (ranges[i + 1]?.first ?? indices.length) - part.first;
  });
  return { vertices: new Float32Array(vertices), indices: new Uint32Array(indices), parts };
}

const vertex = `#version 300 es
in vec3 position, normal, tint;
in vec2 motion;
uniform vec4 pose;
uniform vec3 frame;
out vec3 N, P, base, local;
mat2 rotation(float a){
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
void main(){
  vec3 p=position, n=normal;
  mat2 rot=rotation(pose.z*motion.y);
  p.xy=rot*p.xy;
  n.xy=rot*n.xy;
  p.z+=motion.x*pose.w-frame.z;
  mat2 yaw=rotation(pose.x), pitch=rotation(pose.y);
  p.xz=yaw*p.xz;
  n.xz=yaw*n.xz;
  p.yz=pitch*p.yz;
  n.yz=pitch*n.yz;
  N=n;
  base=tint;
  P=p;
  local=position;
  float w=1.0-p.z/12.;
  gl_Position=vec4(p.xy*frame.xy,-p.z/7.,w);
}`;

const fragment = `#version 300 es
precision highp float;
in vec3 N, P, base, local;
out vec4 color;

float softbox(vec3 r,vec3 dir,float power){
  return pow(max(dot(r,normalize(dir)),0.),power);
}
void main(){
  vec3 n=normalize(N), v=normalize(vec3(0,0,12)-P);
  vec3 r=reflect(-v,n);
  float f=pow(1.-abs(dot(n,v)),3.);
  float brush=sin(length(local.xy)*1350.+sin(local.z*60.))*0.028;
  float key=max(0.,dot(n,normalize(vec3(-.5,.85,.68))));
  float sky=.24+.36*key+.15*n.y+.15*abs(n.z);
  float strip=softbox(r,vec3(-.55,1.,.36),16.)+softbox(r,vec3(.8,-.4,.05),24.);
  float windowLight=smoothstep(.78,.8,abs(r.x))*(1.-smoothstep(.89,.96,abs(r.x)));
  float rim=softbox(r,vec3(.1,.36,-1),4.);
  vec3 env=vec3(1.,.97,.92)*(strip*1.28+windowLight*.61)
          +vec3(.44,.67,1.)*rim*1.35+vec3(1.,.34,.12)*softbox(r,vec3(-1.,-.5,-.64),6.);
  vec3 albedo=base*(sky+brush+.24*key);
  vec3 lit=albedo+(base*.83+.11)*env+(.18+base*.4)*f;
  float occlusion=smoothstep(.02,.58,length(local.xy));
  lit*=mix(.68,1.,occlusion);
  color=vec4(lit,1.);
}`;

export function createDrive(canvas) {
  const gl = canvas.getContext("webgl2", { alpha:true, antialias:true, powerPreference:"low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const { vertices, indices, parts } = driveMesh();
  const count = indices.length;
  const buffers = [];
  for (const [target, data] of [[gl.ARRAY_BUFFER,vertices],[gl.ELEMENT_ARRAY_BUFFER,indices]]) {
    const buffer = gl.createBuffer();
    buffers.push(buffer);
    gl.bindBuffer(target, buffer);
    gl.bufferData(target, data, gl.STATIC_DRAW);
  }
  for (const [name, size, offset] of [["position",3,0],["normal",3,3],["tint",3,6],["motion",2,9]]) {
    const location = gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location,size,gl.FLOAT,false,44,offset*4);
  }
  const pose = gl.getUniformLocation(program,"pose");
  const frame = gl.getUniformLocation(program,"frame");
  gl.enable(gl.DEPTH_TEST);
  return {
    draw(yaw, pitch, spin, explode, selection = null) {
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const part = parts[selection];
      gl.uniform4f(pose, yaw, pitch, spin, part ? 0 : explode);
      const scale = part?.scale ?? 0.62 / (1 + 1.32 * explode);
      gl.uniform3f(frame, scale, scale * canvas.width / canvas.height, part?.center ?? 0);
      const offset = (part?.first ?? 0) * Uint32Array.BYTES_PER_ELEMENT;
      gl.drawElements(gl.TRIANGLES, part?.count ?? count, gl.UNSIGNED_INT, offset);
    },
    dispose() {
      if (gl.isContextLost()) return;
      buffers.forEach((buffer) => gl.deleteBuffer(buffer));
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
