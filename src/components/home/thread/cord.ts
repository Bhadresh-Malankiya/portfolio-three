/**
 * Draws one silk cord. A path is a list of points with a width; the first pass writes how high the
 * cord stands above the page, the second lights that surface. Only the part on screen is drawn.
 */

export type Point = {
  x: number;
  y: number;
  /** Half the thickness of the cord, in pixels */
  w: number;
  /** Which held scene the point belongs to: 0 none, 1 work wall, 2 system */
  t?: number;
  /** Scroll position at which the cord reaches this point. Left out, it follows the page. */
  at?: number;
};
export type Sample = { x: number; y: number; w: number; t: number; at: number; l: number };

const STRIDE = 10;

const CORD_V = `#version 300 es
in vec2 aP,aN;in float aV,aW,aA,aL,aT,aG;uniform vec2 uO,uR;uniform vec2 uT;uniform float uS;
out float vV,vW,vD,vL;
void main(){
  int t=int(aT+.5);float sh=t==1?uT.x:t==2?uT.y:0.;
  float d=(uS-aA)/aG,r=d>-12.?aW*1.25+3.:0.;
  vV=aV*r;vW=aW;vD=d;vL=aL;
  vec2 p=(aP+aN*aV*r+vec2(0.,sh)-uO)/uR;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}`;
const CORD_F = `#version 300 es
precision highp float;in float vV,vW,vD,vL;out vec4 o;
void main(){
  if(vD<=0.)discard;float x=abs(vV),w=vW;if(vD<w)w=sqrt(max(w*w-(w-vD)*(w-vD),0.));
  float ply=.5+.5*sin(vL*2.35/vW*1.2+vV/vW*2.1);
  float h=sqrt(max(w*w-x*x,0.))*(.80+.20*sqrt(ply));
  o=vec4(h,clamp(w-x+.5,0.,1.),0.,1.);}`;
const QUAD_V = `#version 300 es
in vec2 aQ;uniform vec2 uO,uR;out vec2 vP;void main(){vP=uO+aQ*uR;gl_Position=vec4(aQ.x*2.-1.,1.-aQ.y*2.,0.,1.);}`;
const LIGHT_F = `#version 300 es
precision highp float;in vec2 vP;out vec4 o;uniform sampler2D uH;uniform vec2 uO,uR;uniform vec4 uDark;uniform float uK;
vec2 H(vec2 d){vec2 u=(vP+d-uO)/uR;return texture(uH,vec2(u.x,1.-u.y)).rg;}
void main(){
  vec2 c=H(vec2(0.));float shade=0.;
  if(c.y<.995)shade=(H(vec2(-3.,-5.)*uK).y+H(vec2(-5.,-8.)*uK).y+H(vec2(-4.,-11.)*uK).y+H(vec2(-8.,-9.)*uK).y+H(vec2(-7.,-14.)*uK).y)*.2;
  if(c.y<=.002&&shade<=.002){o=vec4(0.);return;}
  const float e=1.1;
  float a=H(vec2(-e,-e)).x,b=H(vec2(0.,-e)).x,d=H(vec2(e,-e)).x,f=H(vec2(-e,0.)).x,g=H(vec2(e,0.)).x,h=H(vec2(-e,e)).x,i=H(vec2(0.,e)).x,j=H(vec2(e,e)).x;
  vec2 s=vec2(d+2.*g+j-a-2.*f-h,h+2.*i+j-a-2.*b-d)/(8.*e);
  vec3 n=normalize(vec3(-s,1.));
  float dif=dot(n,normalize(vec3(-.42,-.62,.66))),spec=pow(max(dot(n,normalize(vec3(-.24,-.40,.90))),0.),26.);
  bool pale=(vP.y>uDark.x&&vP.y<uDark.y)||(vP.y>uDark.z&&vP.y<uDark.w);
  vec3 deep=pale?vec3(.50,.20,.31):vec3(.21,.02,.075),mid=pale?vec3(.90,.65,.73):vec3(.54,.085,.225),lit=pale?vec3(1.,.90,.94):vec3(.78,.22,.39),hot=pale?vec3(1.):vec3(1.,.70,.80);
  vec3 col=mix(deep,mid,smoothstep(-.35,.58,dif));col=mix(col,lit,smoothstep(.60,1.,dif)*.75);col=mix(col,hot,spec*.55);
  float sa=shade*(pale?.42:.24)*(1.-c.y);
  o=vec4(col*c.y+(pale?vec3(.02,.02,.05):vec3(.10,.09,.16))*sa,c.y+sa);}`;

export type Cord = ReturnType<typeof createCord>;

export function createCord(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "high-performance" });
  if (!context || (!context.getExtension("EXT_color_buffer_float") && !context.getExtension("EXT_color_buffer_half_float"))) return null;
  const gl = context;
  const program = (vertex: string, fragment: string) => {
    const p = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) || "shader");
      gl.attachShader(p, shader);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "program");
    return { p, u: (name: string) => gl.getUniformLocation(p, name), a: (name: string) => gl.getAttribLocation(p, name) };
  };
  const cord = program(CORD_V, CORD_F);
  const light = program(QUAD_V, LIGHT_F);
  const at = { cO: cord.u("uO"), cR: cord.u("uR"), cT: cord.u("uT"), cS: cord.u("uS"), lO: light.u("uO"), lR: light.u("uR"), lD: light.u("uDark"), lK: light.u("uK"), lH: light.u("uH") };

  const quadArray = gl.createVertexArray();
  gl.bindVertexArray(quadArray);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(light.a("aQ"));
  gl.vertexAttribPointer(light.a("aQ"), 2, gl.FLOAT, false, 0, 0);

  const cordArray = gl.createVertexArray();
  const cordBuffer = gl.createBuffer();
  gl.bindVertexArray(cordArray);
  gl.bindBuffer(gl.ARRAY_BUFFER, cordBuffer);
  let offset = 0;
  for (const [name, size] of [["aP", 2], ["aN", 2], ["aV", 1], ["aW", 1], ["aA", 1], ["aL", 1], ["aT", 1], ["aG", 1]] as const) {
    const location = cord.a(name);
    if (location >= 0) {
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, STRIDE * 4, offset);
    }
    offset += size * 4;
  }
  const texture = gl.createTexture();
  const target = gl.createFramebuffer();
  let W = 0, H = 0, count = 0;

  return {
    lost: () => gl.isContextLost(),
    size(w: number, h: number, ratio: number) {
      W = w; H = h;
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, canvas.width, canvas.height, 0, gl.RG, gl.HALF_FLOAT, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    },
    path(data: number[]) {
      count = data.length / STRIDE;
      gl.bindBuffer(gl.ARRAY_BUFFER, cordBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    },
    /** y: page position of the drawing's top. s: how far the cord has come. shift: how far each held scene has travelled. */
    draw(y: number, s: number, shift: readonly [number, number], dark: readonly [number, number, number, number], shadow: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendEquation(gl.MAX);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.useProgram(cord.p);
      gl.uniform2f(at.cO, 0, y);
      gl.uniform2f(at.cR, W, H);
      gl.uniform2f(at.cT, shift[0], shift[1]);
      gl.uniform1f(at.cS, s);
      gl.bindVertexArray(cordArray);
      gl.drawArrays(gl.TRIANGLES, 0, count);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.disable(gl.BLEND);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(light.p);
      gl.uniform2f(at.lO, 0, y);
      gl.uniform2f(at.lR, W, H);
      gl.uniform4f(at.lD, ...dark);
      gl.uniform1f(at.lK, shadow);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(at.lH, 0);
      gl.bindVertexArray(quadArray);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    end() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}

/** Smooths a few points into a dense line and works out when the cord reaches each part of it. */
export function sample(points: Point[], reach: number, from = -1e9): Sample[] {
  const P = [points[0], ...points, points[points.length - 1]];
  const out: Sample[] = [];
  let length = 0;
  let at = from;
  for (let i = 1; i < P.length - 2; i++) {
    const [a, b, c, d] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    const span = Math.hypot(c.x - b.x, c.y - b.y);
    if (span < 0.01) continue;
    const knot = (p: Point, q: Point) => Math.max(1e-3, Math.sqrt(Math.hypot(p.x - q.x, p.y - q.y)));
    const t1 = knot(a, b), t2 = t1 + knot(b, c), t3 = t2 + knot(c, d);
    const curve = (t: number, f: "x" | "y") => {
      const A1 = (a[f] * (t1 - t) + b[f] * t) / t1, A2 = (b[f] * (t2 - t) + c[f] * (t - t1)) / (t2 - t1), A3 = (c[f] * (t3 - t) + d[f] * (t - t2)) / (t3 - t2);
      const B1 = (A1 * (t2 - t) + A2 * t) / t2, B2 = (A2 * (t3 - t) + A3 * (t - t1)) / (t3 - t1);
      return (B1 * (t2 - t) + B2 * (t - t1)) / (t2 - t1);
    };
    const n = Math.max(1, Math.ceil(span / 5));
    for (let j = i === 1 ? 0 : 1; j <= n; j++) {
      const u = j / n, q = u * u * (3 - 2 * u);
      const x = curve(t1 + (t2 - t1) * u, "x"), y = curve(t1 + (t2 - t1) * u, "y");
      const last = out[out.length - 1];
      const step = last ? Math.hypot(x - last.x, y - last.y) : 0;
      length += step;
      at = b.at !== undefined && c.at !== undefined ? Math.max(at, b.at + (c.at - b.at) * u) : Math.max(at + step * 0.2, y - reach);
      out.push({ x, y, w: b.w + (c.w - b.w) * q, t: c.t ?? 0, at, l: length });
    }
  }
  return out;
}

export function ribbon(out: number[], S: Sample[]) {
  const frame = S.map((p, i) => {
    const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)];
    const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
    return { nx: dy / l, ny: -dx / l, g: Math.min(8, Math.max(0.05, (b.at - a.at) / l)) };
  });
  const put = (i: number, side: number) => { const p = S[i], f = frame[i]; out.push(p.x, p.y, f.nx, f.ny, side, p.w, p.at, p.l, p.t, f.g); };
  for (let i = 1; i < S.length; i++) {
    if (S[i].t !== S[i - 1].t) continue;
    put(i - 1, -1); put(i - 1, 1); put(i, -1); put(i, -1); put(i - 1, 1); put(i, 1);
  }
}
