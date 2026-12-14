"use client";

import { useEffect, useRef } from "react";

/*
 * Slow, dark "liquid" background: domain-warped noise in a full-screen WebGL
 * quad. Drawn at half resolution and 30 fps, paused when the tab is hidden,
 * and drawn once (no animation) for people who ask for reduced motion.
 */

const vertex = `
attribute vec2 p;
varying vec2 vUv;
void main() {
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const fragment = `
precision mediump float;
uniform float uTime;
uniform vec2 uResolution;
varying vec2 vUv;

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 st) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.866025, 0.5, -0.5, 0.866025);
  for (int i = 0; i < 5; i++) {
    v += a * snoise(st);
    st = rot * st * 2.07;
    a *= 0.46;
  }
  return v;
}

float ign(vec2 pos) {
  return fract(52.9829189 * fract(dot(pos, vec2(0.06711056, 0.00583715))));
}

void main() {
  vec2 uv = vUv;
  uv.x *= uResolution.x / uResolution.y;
  float t = uTime * 0.05;

  vec2 q = vec2(fbm(uv * 1.8 + t * 0.6), fbm(uv * 1.8 + vec2(5.2, 1.3) + t * 0.5));
  vec2 r = vec2(fbm(uv * 2.4 + q * 2.2 + vec2(1.7, 9.2) + t * 0.7),
                fbm(uv * 2.4 + q * 2.2 + vec2(8.3, 2.8) + t * 0.65));
  float f = fbm(uv * 3.0 + r * 1.8 + t * 0.5) * 0.5 + 0.5;

  float bright = pow(smoothstep(0.30, 0.80, f), 1.6) * 0.12 + 0.015;
  bright += (ign(gl_FragCoord.xy) - 0.5) * 0.012;

  vec2 vig = vUv - 0.5;
  vig.x *= 0.85;
  bright *= pow(clamp(1.0 - dot(vig, vig) * 2.6, 0.0, 1.0), 0.5);
  bright = max(bright, 0.012);

  // a faint green cast in the brighter swirls
  vec3 col = vec3(bright) * vec3(0.93, 1.0, 0.96);
  gl_FragColor = vec4(col, 1.0);
}`;

const FPS = 30;
const SCALE = 0.5;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

export function ShaderBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });
    if (!canvas || !gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, vertex);
    const fs = compile(gl, gl.FRAGMENT_SHADER, fragment);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const p = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    const uTime = gl.getUniformLocation(program, "uTime");
    const uRes = gl.getUniformLocation(program, "uResolution");

    function resize() {
      if (!canvas || !gl) return;
      canvas.width = Math.max(1, Math.round(window.innerWidth * SCALE));
      canvas.height = Math.max(1, Math.round(window.innerHeight * SCALE));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    }

    const start = performance.now();
    function draw(now: number) {
      gl!.uniform1f(uTime, (now - start) / 1000 + 20);
      gl!.drawArrays(gl!.TRIANGLES, 0, 6);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = 0;
    function loop(now: number) {
      frame = requestAnimationFrame(loop);
      if (document.hidden || now - last < 1000 / FPS) return;
      last = now;
      draw(now);
    }
    if (still) {
      draw(start);
    } else {
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return (
    <>
      <canvas
        ref={ref}
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-20 h-full w-full"
      />
      <div aria-hidden className="grain pointer-events-none fixed inset-0 -z-10" />
    </>
  );
}
