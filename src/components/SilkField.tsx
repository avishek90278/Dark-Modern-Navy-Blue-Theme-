"use client";

import { useEffect, useRef } from "react";
import type { AccentMood } from "@/data/portfolio";

interface SilkFieldProps {
  mood: AccentMood;
}

const VERT = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

// Native-Retina volumetric dark silk shader — live-morphs across AccentMoods
const FRAG = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_scroll;
  uniform vec2 u_ripple;
  uniform float u_rippleAge;
  uniform vec3 u_base;
  uniform vec3 u_mid;
  uniform vec3 u_accent;
  uniform vec3 u_warm;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res.xy;
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);
    float md = length(p - m);
    float cursorPull = exp(-md * md * 3.0) * 0.24;

    vec2 rp = (u_ripple - 0.5) * vec2(aspect, 1.0);
    float rd = length(p - rp);
    float rippleWave =
      sin((rd - u_rippleAge * 0.95) * 26.0) *
      exp(-abs(rd - u_rippleAge * 0.95) * 7.8) *
      exp(-u_rippleAge * 1.1);

    float t = u_time * 0.14;
    vec2 q = vec2(
      fbm(p * 1.55 + vec2(t, -t * 0.6 + u_scroll * 0.7)),
      fbm(p * 1.45 + vec2(-t * 0.7, t * 0.5))
    );
    vec2 r = vec2(
      fbm(p * 1.9 + q * 1.6 + (p - m) * cursorPull + vec2(1.7, 9.2) + t * 0.4),
      fbm(p * 1.85 + q * 1.5 + rippleWave * 0.16 + vec2(8.3, 2.8) - t * 0.3)
    );
    float f = fbm(p * 1.65 + r * 1.35);

    float ridge = smoothstep(0.42, 0.88, f);
    float glint = pow(clamp(f, 0.0, 1.0), 4.0);
    float cursorGlow = exp(-md * md * 4.0) * 0.18;

    vec3 col = mix(u_base, u_mid, ridge * 0.96);
    col += u_accent * (glint * 0.25 + cursorGlow * 0.55 + max(rippleWave, 0.0) * 0.22);
    col += u_warm * (pow(clamp(r.x, 0.0, 1.0), 5.0) * 0.15 + max(rippleWave, 0.0) * 0.09);

    float vig = smoothstep(1.38, 0.12, length(p * vec2(0.82, 1.0)));
    col = mix(u_base, col, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function moodPalette(mood: AccentMood) {
  if (mood === "brass") {
    return {
      base: [0.028, 0.024, 0.018],
      mid: [0.078, 0.056, 0.032],
      accent: [0.95, 0.73, 0.41],
      warm: [0.46, 0.8, 1.0],
    };
  }
  if (mood === "crimson") {
    return {
      base: [0.028, 0.014, 0.018],
      mid: [0.092, 0.028, 0.04],
      accent: [0.9, 0.3, 0.32],
      warm: [0.96, 0.68, 0.46],
    };
  }
  return {
    base: [0.019, 0.029, 0.052],
    mid: [0.038, 0.072, 0.125],
    accent: [0.46, 0.8, 1.0],
    warm: [0.92, 0.71, 0.42],
  };
}

export function SilkField({ mood }: SilkFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const moodRef = useRef<AccentMood>(mood);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let mouseX = 0.65;
    let mouseY = 0.5;
    let targetX = 0.65;
    let targetY = 0.5;
    let scrollNorm = 0;
    let rippleX = 0.5;
    let rippleY = 0.5;
    let rippleStart = -10;
    let rafId = 0;

    // Smoothly lerped shader palette for silky mood morphing
    const cur = moodPalette(moodRef.current);

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX / Math.max(1, window.innerWidth);
      targetY = 1 - e.clientY / Math.max(1, window.innerHeight);
    };

    const onDown = (e: PointerEvent) => {
      if (window.scrollY > window.innerHeight) return;
      rippleX = e.clientX / Math.max(1, window.innerWidth);
      rippleY = 1 - e.clientY / Math.max(1, window.innerHeight);
      rippleStart = performance.now() / 1000;
    };

    const onScroll = () => {
      scrollNorm = Math.min(1.5, window.scrollY / Math.max(1, window.innerHeight));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const gl = canvas.getContext("webgl", { alpha: false, antialias: false });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      if (gl) gl.viewport(0, 0, w, h);
    };
    resize();
    window.addEventListener("resize", resize);

    if (gl) {
      const compile = (type: number, src: string) => {
        const s = gl.createShader(type);
        if (!s) return null;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      };
      const vs = compile(gl.VERTEX_SHADER, VERT);
      const fs = compile(gl.FRAGMENT_SHADER, FRAG);
      const prog = gl.createProgram();

      if (vs && fs && prog) {
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        gl.useProgram(prog);

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
          gl.STATIC_DRAW
        );
        const aPos = gl.getAttribLocation(prog, "a_pos");
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

        const uRes = gl.getUniformLocation(prog, "u_res");
        const uTime = gl.getUniformLocation(prog, "u_time");
        const uMouse = gl.getUniformLocation(prog, "u_mouse");
        const uScroll = gl.getUniformLocation(prog, "u_scroll");
        const uRipple = gl.getUniformLocation(prog, "u_ripple");
        const uRippleAge = gl.getUniformLocation(prog, "u_rippleAge");
        const uBase = gl.getUniformLocation(prog, "u_base");
        const uMid = gl.getUniformLocation(prog, "u_mid");
        const uAccent = gl.getUniformLocation(prog, "u_accent");
        const uWarm = gl.getUniformLocation(prog, "u_warm");

        const lerpVec = (a: number[], b: number[], k: number) => {
          a[0] += (b[0] - a[0]) * k;
          a[1] += (b[1] - a[1]) * k;
          a[2] += (b[2] - a[2]) * k;
        };

        const render = (now: number) => {
          const t = prefersReduced ? 1.5 : now / 1000;
          mouseX += (targetX - mouseX) * 0.055;
          mouseY += (targetY - mouseY) * 0.055;

          const targetPal = moodPalette(moodRef.current);
          lerpVec(cur.base, targetPal.base, 0.06);
          lerpVec(cur.mid, targetPal.mid, 0.06);
          lerpVec(cur.accent, targetPal.accent, 0.06);
          lerpVec(cur.warm, targetPal.warm, 0.06);

          if (window.scrollY < window.innerHeight * 1.15) {
            gl.uniform2f(uRes, canvas.width, canvas.height);
            gl.uniform1f(uTime, t);
            gl.uniform2f(uMouse, mouseX, mouseY);
            gl.uniform1f(uScroll, scrollNorm);
            gl.uniform2f(uRipple, rippleX, rippleY);
            gl.uniform1f(uRippleAge, Math.max(0, t - rippleStart));
            gl.uniform3fv(uBase, cur.base);
            gl.uniform3fv(uMid, cur.mid);
            gl.uniform3fv(uAccent, cur.accent);
            gl.uniform3fv(uWarm, cur.warm);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
          }

          if (!prefersReduced) rafId = requestAnimationFrame(render);
        };
        rafId = requestAnimationFrame(render);

        return () => {
          cancelAnimationFrame(rafId);
          window.removeEventListener("resize", resize);
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerdown", onDown);
          window.removeEventListener("scroll", onScroll);
        };
      }
    }

    const ctx = canvas.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(
        canvas.width * 0.65,
        canvas.height * 0.45,
        20,
        canvas.width * 0.5,
        canvas.height * 0.5,
        canvas.width * 0.85
      );
      g.addColorStop(0, "#0e223d");
      g.addColorStop(1, "#05070d");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="silk-canvas" aria-hidden="true" />;
}
