import { useEffect, useRef } from 'react';

/* ─── GLSL ─────────────────────────────────────────────────────────────── */

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform float u_t;
uniform vec2  u_res;

/* smooth gradient noise (Inigo Quilez) */
vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453) * 2.0 - 1.0;
}
float gnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(dot(hash2(i+vec2(0,0)), f-vec2(0,0)), dot(hash2(i+vec2(1,0)), f-vec2(1,0)), u.x),
    mix(dot(hash2(i+vec2(0,1)), f-vec2(0,1)), dot(hash2(i+vec2(1,1)), f-vec2(1,1)), u.x),
    u.y
  );
}
/* fractional brownian motion — layered octaves for organic turbulence */
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
  for (int i = 0; i < 5; i++) { v += a * gnoise(p); p = rot * p * 2.02; a *= 0.48; }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float ar = u_res.x / u_res.y;
  uv.x *= ar;

  float t = u_t * 0.10;

  /* domain warp — run two fbm passes to get fluid distortion */
  vec2 q = vec2(fbm(uv + vec2(0.0, 0.0)), fbm(uv + vec2(5.2, 1.3)));
  vec2 r = vec2(fbm(uv + 4.0*q + vec2(1.7 + t*0.25, 9.2)),
                fbm(uv + 4.0*q + vec2(8.3 + t*0.18, 2.8)));
  float f = fbm(uv + 4.5*r + t*0.15);
  f = f * 0.5 + 0.5;

  /* three drifting glow centres */
  vec2 c1 = vec2(ar*0.28 + 0.18*sin(t*0.70), 0.52 + 0.14*cos(t*0.55));
  vec2 c2 = vec2(ar*0.72 + 0.16*cos(t*0.60), 0.44 + 0.12*sin(t*0.80));
  vec2 c3 = vec2(ar*0.50 + 0.22*sin(t*0.40+1.2), 0.68 + 0.10*cos(t*0.95));

  float g1 = exp(-length(uv - c1) * 3.8);
  float g2 = exp(-length(uv - c2) * 4.2);
  float g3 = exp(-length(uv - c3) * 5.5);

  /* brand palette — dark base + ContactButton accent colours */
  vec3 base  = vec3(0.047, 0.047, 0.047);   /* #0C0C0C                 */
  vec3 purp  = vec3(0.463, 0.129, 0.690);   /* #7621B0  purple         */
  vec3 magen = vec3(0.714, 0.000, 0.659);   /* #B600A8  magenta        */
  vec3 ember = vec3(0.745, 0.298, 0.000);   /* #BE4C00  burnt orange   */
  vec3 deep  = vec3(0.094, 0.004, 0.122);   /* #18011F  near-black     */

  vec3 col = base;
  /* warp-field tint */
  col = mix(col, deep,  smoothstep(0.3, 0.9, f) * 0.8);
  /* glow blobs */
  col = mix(col, purp,  g1 * 0.55);
  col = mix(col, magen, g2 * 0.48);
  col = mix(col, ember, g3 * 0.32);
  /* very faint grain so it doesn't look flat */
  float grain = gnoise(uv * 180.0 + t * 20.0) * 0.018;
  col += grain;

  /* vignette — keep edges dark, protect centre readability */
  vec2 vig_uv  = gl_FragCoord.xy / u_res - 0.5;
  float vignette = 1.0 - dot(vig_uv, vig_uv) * 1.4;
  col *= clamp(vignette, 0.0, 1.0);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

/* ─── helpers ───────────────────────────────────────────────────────────── */

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

function createProgram(gl: WebGLRenderingContext) {
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  return prog;
}

/* ─── component ─────────────────────────────────────────────────────────── */

export default function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl');
    if (!gl) return; // graceful fallback — dark bg shows via CSS

    const prog = createProgram(gl);
    gl.useProgram(prog);

    /* full-screen quad */
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u_t   = gl.getUniformLocation(prog, 'u_t');
    const u_res = gl.getUniformLocation(prog, 'u_res');

    let raf: number;
    let start = performance.now();
    let visible = false;

    // Pause the shader loop when the canvas is off-screen
    const observer = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting; },
      { threshold: 0.01 },
    );
    observer.observe(canvas);

    // Render at half resolution — the organic blur hides it, 4× cheaper
    const resize = () => {
      canvas.width  = Math.round(canvas.offsetWidth  * 0.5);
      canvas.height = Math.round(canvas.offsetHeight * 0.5);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const render = () => {
      raf = requestAnimationFrame(render);
      if (!visible) return;
      const elapsed = (performance.now() - start) / 1000;
      gl.uniform1f(u_t, elapsed);
      gl.uniform2f(u_res, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    resize();
    window.addEventListener('resize', resize);
    render();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
      }}
    />
  );
}
