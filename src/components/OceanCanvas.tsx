"use client";

import { useEffect, useRef } from "react";
import type { ThemeMode } from "@/data/portfolio";

interface OceanCanvasProps {
  theme: ThemeMode;
  blackout: boolean;
}

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

// Bathymetric ocean current contours + cursor-reactive caustic ripples
const FRAGMENT_SHADER = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec2 u_ripple;
  uniform float u_rippleAge;
  uniform vec3 u_bg;
  uniform vec3 u_accent;
  uniform vec3 u_brass;

  float waveField(vec2 p, float t) {
    float v = 0.0;
    v += sin(p.x * 2.1 + t * 0.42 + cos(p.y * 1.4 - t * 0.31) * 1.15);
    v += sin(p.y * 2.8 - t * 0.36 + sin(p.x * 1.7 + t * 0.25) * 0.95) * 0.72;
    v += cos((p.x + p.y) * 1.85 + t * 0.22) * 0.45;
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res.xy;
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 2.0;

    vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0) * 2.0;
    float md = length(p - m);
    float mousePull = exp(-md * md * 2.6) * 0.65;

    vec2 rp = (u_ripple - 0.5) * vec2(aspect, 1.0) * 2.0;
    float rd = length(p - rp);
    float ring = sin((rd - u_rippleAge * 1.35) * 18.0) * exp(-abs(rd - u_rippleAge * 1.35) * 5.2) * exp(-u_rippleAge * 0.85);

    float w = waveField(p + (p - m) * mousePull * 0.22, u_time) + ring * 1.35;

    // Crisp topographic contour lines — calm maritime chart feel
    float contour = abs(fract(w * 1.15) - 0.5);
    float line = smoothstep(0.06, 0.008, contour) * 0.22;

    float glowPool = smoothstep(1.9, 0.0, length(p - vec2(0.45 * aspect, 0.12))) * 0.22;
    float cursorLight = exp(-md * md * 3.8) * 0.18;

    float ridge = smoothstep(0.85, 1.8, w) * 0.14;

    vec3 col = u_bg;
    col += u_accent * (line * 0.72 + glowPool * 0.65 + cursorLight + ridge * 0.45);
    col += u_brass * (smoothstep(0.03, 0.004, abs(fract(w * 0.55 + 0.25) - 0.5)) * 0.08 + max(ring, 0.0) * 0.22);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function getPalette(theme: ThemeMode, blackout: boolean) {
  if (blackout) {
    return {
      bg: [0.045, 0.014, 0.014] as [number, number, number],
      accent: [0.95, 0.28, 0.24] as [number, number, number],
      brass: [0.92, 0.48, 0.22] as [number, number, number],
    };
  }
  if (theme === "daylight") {
    return {
      bg: [0.957, 0.945, 0.918] as [number, number, number],
      accent: [0.0, 0.43, 0.62] as [number, number, number],
      brass: [0.66, 0.42, 0.08] as [number, number, number],
    };
  }
  if (theme === "bridge") {
    return {
      bg: [0.047, 0.027, 0.027] as [number, number, number],
      accent: [1.0, 0.52, 0.30] as [number, number, number],
      brass: [0.96, 0.72, 0.38] as [number, number, number],
    };
  }
  return {
    bg: [0.02, 0.043, 0.075] as [number, number, number],
    accent: [0.32, 0.82, 1.0] as [number, number, number],
    brass: [0.95, 0.72, 0.39] as [number, number, number],
  };
}

export function OceanCanvas({ theme, blackout }: OceanCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({
    theme,
    blackout,
    mouseX: 0.65,
    mouseY: 0.52,
    targetX: 0.65,
    targetY: 0.52,
    rippleX: 0.65,
    rippleY: 0.52,
    rippleStart: -10,
  });

  useEffect(() => {
    stateRef.current.theme = theme;
    stateRef.current.blackout = blackout;
  }, [theme, blackout]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      stateRef.current.targetX = (e.clientX - rect.left) / rect.width;
      stateRef.current.targetY = 1.0 - (e.clientY - rect.top) / rect.height;
    };

    const handleDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY > rect.bottom || rect.height === 0) return;
      stateRef.current.rippleX = (e.clientX - rect.left) / rect.width;
      stateRef.current.rippleY = 1.0 - (e.clientY - rect.top) / rect.height;
      stateRef.current.rippleStart = performance.now() / 1000;
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });

    let rafId = 0;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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
      const compile = (type: number, source: string) => {
        const s = gl.createShader(type);
        if (!s) return null;
        gl.shaderSource(s, source);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          gl.deleteShader(s);
          return null;
        }
        return s;
      };

      const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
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
        const uRipple = gl.getUniformLocation(prog, "u_ripple");
        const uRippleAge = gl.getUniformLocation(prog, "u_rippleAge");
        const uBg = gl.getUniformLocation(prog, "u_bg");
        const uAccent = gl.getUniformLocation(prog, "u_accent");
        const uBrass = gl.getUniformLocation(prog, "u_brass");

        const render = (nowMs: number) => {
          const t = prefersReduced ? 1.2 : nowMs / 1000;
          const st = stateRef.current;
          st.mouseX += (st.targetX - st.mouseX) * 0.06;
          st.mouseY += (st.targetY - st.mouseY) * 0.06;

          const pal = getPalette(st.theme, st.blackout);
          gl.uniform2f(uRes, canvas.width, canvas.height);
          gl.uniform1f(uTime, t);
          gl.uniform2f(uMouse, st.mouseX, st.mouseY);
          gl.uniform2f(uRipple, st.rippleX, st.rippleY);
          gl.uniform1f(uRippleAge, Math.max(0, t - st.rippleStart));
          gl.uniform3fv(uBg, pal.bg);
          gl.uniform3fv(uAccent, pal.accent);
          gl.uniform3fv(uBrass, pal.brass);
          gl.drawArrays(gl.TRIANGLES, 0, 6);

          if (!prefersReduced) {
            rafId = requestAnimationFrame(render);
          }
        };

        rafId = requestAnimationFrame(render);

        return () => {
          cancelAnimationFrame(rafId);
          window.removeEventListener("resize", resize);
          window.removeEventListener("pointermove", handleMove);
          window.removeEventListener("pointerdown", handleDown);
        };
      }
    }

    // Graceful Canvas2D contour fallback if WebGL is unavailable
    const ctx2d = canvas.getContext("2d");
    if (ctx2d) {
      const render2d = (nowMs: number) => {
        const t = prefersReduced ? 0 : nowMs / 1000;
        const st = stateRef.current;
        const pal = getPalette(st.theme, st.blackout);
        const w = canvas.width;
        const h = canvas.height;
        ctx2d.fillStyle = `rgb(${Math.round(pal.bg[0] * 255)}, ${Math.round(pal.bg[1] * 255)}, ${Math.round(pal.bg[2] * 255)})`;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = `rgba(${Math.round(pal.accent[0] * 255)}, ${Math.round(pal.accent[1] * 255)}, ${Math.round(pal.accent[2] * 255)}, 0.12)`;
        ctx2d.lineWidth = 1.25;
        for (let i = 0; i < 12; i++) {
          ctx2d.beginPath();
          for (let x = 0; x <= w; x += 24) {
            const y = (h / 12) * i + Math.sin(x * 0.004 + t * 0.5 + i) * 28;
            if (x === 0) ctx2d.moveTo(x, y);
            else ctx2d.lineTo(x, y);
          }
          ctx2d.stroke();
        }
        if (!prefersReduced) rafId = requestAnimationFrame(render2d);
      };
      rafId = requestAnimationFrame(render2d);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
    };
  }, []);

  return <canvas ref={canvasRef} className="ocean-canvas" aria-hidden="true" />;
}
