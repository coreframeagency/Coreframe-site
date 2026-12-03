"use client";

import { useEffect, useRef } from "react";

/**
 * Hero background — particles flowing on an infinity path (echoes the `co` mark).
 * Raw WebGL2: every particle position is computed on the GPU, so the CPU does
 * no per-frame work beyond a handful of uniforms. No Three.js bundle weight.
 */

const VERT = `#version 300 es
in float aU;
in float aSpeed;
in float aKind;
in vec3 aOff;
uniform float uTime;
uniform vec2 uTilt;
uniform float uAspect;
uniform float uScale;
uniform float uPx;
uniform float uVertical;
out vec4 vColor;

const float A = 4.2;
const float CAM = 10.0;
const float F = 2.4142136;

vec3 curve(float u) {
  float s = sin(u);
  float c = cos(u);
  float d = 1.0 + s * s;
  return vec3(A * c / d, A * s * c / d, 0.9 * s * c);
}

void main() {
  vec3 p;
  float size;
  if (aKind < 0.5) {
    p = curve(aU + uTime * aSpeed) + aOff;
    size = 1.9;
    vColor = vec4(0.961, 0.953, 0.922, 1.0) * 0.42;
  } else if (aKind < 1.5) {
    float k = 1.0 + aU / 90.0;
    p = curve(uTime * 0.9 - aU * 0.007) + aOff * 0.2 * k;
    size = 3.2 * (1.25 - aU / 120.0);
    vColor = vec4(0.651, 1.0, 0.0, 1.0) * (1.0 - aU / 110.0);
  } else {
    p = curve(aU);
    size = 1.0;
    vColor = vec4(0.149, 0.149, 0.149, 1.0);
  }
  if (uVertical > 0.5) p = vec3(-p.y, p.x, p.z);
  p *= uScale;
  float cx = cos(uTilt.x), sx = sin(uTilt.x);
  p = vec3(p.x, cx * p.y - sx * p.z, sx * p.y + cx * p.z);
  float cy = cos(uTilt.y), sy = sin(uTilt.y);
  p = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z);
  float w = CAM - p.z;
  gl_Position = vec4(p.x * F / uAspect, p.y * F, 0.0, w);
  gl_PointSize = size * uPx * (CAM / w);
}`;

const FRAG = `#version 300 es
precision mediump float;
in vec4 vColor;
uniform float uLine;
out vec4 outColor;
void main() {
  if (uLine > 0.5) { outColor = vColor; return; }
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float d = dot(q, q);
  if (d > 1.0) discard;
  outColor = vColor * (1.0 - smoothstep(0.4, 1.0, d));
}`;

const HEAD = 90;
const PATH = 400;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (gl.getShaderParameter(s, gl.COMPILE_STATUS)) return s;
  gl.deleteShader(s);
  return null;
}

export default function HeroLoop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: true });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cloud = mobile ? 1300 : 2600;
    const total = cloud + HEAD + PATH + 1;
    const data = new Float32Array(total * 6);
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) * 0.16;
    let o = 0;
    for (let i = 0; i < cloud; i++) {
      data.set([Math.random() * Math.PI * 2, 0.18 + Math.random() * 0.12, 0, gauss(), gauss(), gauss()], o);
      o += 6;
    }
    for (let i = 0; i < HEAD; i++) {
      data.set([i, 0, 1, gauss(), gauss(), 0], o);
      o += 6;
    }
    for (let i = 0; i <= PATH; i++) {
      data.set([(i / PATH) * Math.PI * 2, 0, 2, 0, 0, 0], o);
      o += 6;
    }

    const vao = gl.createVertexArray();
    const buffer = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const attr = (name: string, size: number, offset: number) => {
      const loc = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 24, offset * 4);
    };
    attr("aU", 1, 0);
    attr("aSpeed", 1, 1);
    attr("aKind", 1, 2);
    attr("aOff", 3, 3);
    gl.bindVertexArray(null);

    const u = {
      time: gl.getUniformLocation(program, "uTime"),
      tilt: gl.getUniformLocation(program, "uTilt"),
      aspect: gl.getUniformLocation(program, "uAspect"),
      scale: gl.getUniformLocation(program, "uScale"),
      px: gl.getUniformLocation(program, "uPx"),
      vertical: gl.getUniformLocation(program, "uVertical"),
      line: gl.getUniformLocation(program, "uLine"),
    };

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let aspect = 1;
    let dpr = 1;
    let t = reduce ? 14 : 0;
    let raf = 0;
    let last = 0;
    let onScreen = true;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      aspect = w / h;
      draw();
    };

    const draw = () => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(program);
      gl.uniform1f(u.time, t);
      gl.uniform2f(u.tilt, -0.25 + mouse.y * 0.3, mouse.x * 0.45);
      gl.uniform1f(u.aspect, aspect);
      // Portrait screens stand the loop upright so it fills the height.
      const vertical = aspect < 0.8;
      gl.uniform1f(u.vertical, vertical ? 1 : 0);
      gl.uniform1f(u.scale, vertical ? 0.9 : Math.min(1, aspect * 0.85));
      gl.uniform1f(u.px, dpr);
      gl.bindVertexArray(vao);
      gl.uniform1f(u.line, 1);
      gl.drawArrays(gl.LINE_STRIP, cloud + HEAD, PATH + 1);
      gl.uniform1f(u.line, 0);
      gl.drawArrays(gl.POINTS, 0, cloud + HEAD);
      gl.bindVertexArray(null);
    };

    // Touch screens have no hover: the loop sways by itself, leans with scroll, and follows a finger.
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let touching = false;
    let fingerIdle = 0;

    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      if (!reduce) t += dt;
      if (coarse && !reduce && !touching) {
        const lean = Math.max(-1, Math.min(1, window.scrollY / 600));
        mouse.tx = Math.sin(t * 0.55) * 0.6;
        mouse.ty = Math.cos(t * 0.4) * 0.35 - lean * 0.6;
      }
      const k = 1 - Math.exp(-dt * 4);
      mouse.x += (mouse.tx - mouse.x) * k;
      mouse.y += (mouse.ty - mouse.y) * k;
      draw();
      const settling = Math.abs(mouse.tx - mouse.x) + Math.abs(mouse.ty - mouse.y) > 0.001;
      if (onScreen && !document.hidden && (!reduce || settling)) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf || !onScreen || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      mouse.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.ty = -(((e.clientY - r.top) / r.height) * 2 - 1);
      wake();
    };
    const onLeave = () => {
      mouse.tx = 0;
      mouse.ty = 0;
      wake();
    };
    const onTouch = (e: TouchEvent) => {
      const f = e.touches[0];
      if (!f || reduce) return;
      const r = host.getBoundingClientRect();
      if (f.clientY < r.top || f.clientY > r.bottom) return;
      touching = true;
      window.clearTimeout(fingerIdle);
      mouse.tx = Math.max(-1, Math.min(1, ((f.clientX - r.left) / r.width) * 2 - 1)) * 1.4;
      mouse.ty = -(((f.clientY - r.top) / r.height) * 2 - 1) * 1.1;
      wake();
    };
    const onTouchEnd = () => {
      window.clearTimeout(fingerIdle);
      fingerIdle = window.setTimeout(() => {
        touching = false;
        wake();
      }, 900);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver((entries) => {
      onScreen = entries.some((entry) => entry.isIntersecting);
      wake();
    });
    io.observe(host);
    document.addEventListener("visibilitychange", wake);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    resize();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", wake);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      window.clearTimeout(fingerIdle);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero__bg" aria-hidden="true" />;
}
