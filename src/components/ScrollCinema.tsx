"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const TOTAL_FRAMES = 240;
const FRAME_URL = (idx: number) =>
  `/frames/${String(idx).padStart(3, "0")}.webp`;

// Smooth opacity envelope for whispered editorial beats along the scroll track
function beatOpacity(progress: number, start: number, peakIn: number, peakOut: number, end: number) {
  if (progress <= start || progress >= end) return 0;
  if (progress < peakIn) return (progress - start) / (peakIn - start);
  if (progress > peakOut) return (end - progress) / (end - peakOut);
  return 1;
}

export function ScrollCinema() {
  const trackRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [loadPct, setLoadPct] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const track = trackRef.current;
    if (!canvas || !track) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const frames: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES + 1).fill(null);
    let cancelled = false;
    let rafId = 0;

    // Frame state with damped inertia for liquid-smooth scrubbing
    let targetFrame = 1;
    let currentFrame = 1;
    let lastDrawn = -1;
    let loadedCount = 0;

    const drawCover = (img: HTMLImageElement, alpha = 1) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth || 1280;
      const ih = img.naturalHeight || 720;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      // Keep subject slightly centered-high on narrow phones
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * (cw < ch ? 0.35 : 0.48);

      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.globalAlpha = 1;
    };

    const getNearestLoaded = (index: number): HTMLImageElement | null => {
      const clamped = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(index)));
      if (frames[clamped]) return frames[clamped];
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        if (clamped - offset >= 1 && frames[clamped - offset]) return frames[clamped - offset];
        if (clamped + offset <= TOTAL_FRAMES && frames[clamped + offset]) return frames[clamped + offset];
      }
      return null;
    };

    const paintFrame = (floatIdx: number) => {
      const baseIdx = Math.max(1, Math.min(TOTAL_FRAMES, Math.floor(floatIdx)));
      const nextIdx = Math.min(TOTAL_FRAMES, baseIdx + 1);
      const frac = floatIdx - baseIdx;

      const baseImg = frames[baseIdx] || getNearestLoaded(baseIdx);
      if (!baseImg) return;

      ctx.fillStyle = "#060406";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawCover(baseImg, 1);

      // Sub-frame cross-blend eliminates stepping when scrolling slowly
      if (frac > 0.04 && nextIdx !== baseIdx && frames[nextIdx]) {
        drawCover(frames[nextIdx]!, frac);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        lastDrawn = -1;
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const loadFrame = (idx: number, priority?: "high" | "low"): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled || frames[idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        if (priority) {
          img.fetchPriority = priority;
        }
        img.onload = () => {
          if (cancelled) return;
          frames[idx] = img;
          loadedCount += 1;
          if (loadedCount === 1 || loadedCount % 12 === 0 || loadedCount === TOTAL_FRAMES) {
            setLoadPct(Math.round((loadedCount / TOTAL_FRAMES) * 100));
          }
          if (idx === 1 || lastDrawn < 0) {
            lastDrawn = -1;
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = FRAME_URL(idx);
      });

    // Progressive 3-phase loading starting strictly from frame 001
    const preload = async () => {
      // Phase 1: Instant opening frame 001
      await loadFrame(1, "high");
      if (cancelled) return;
      paintFrame(1);
      lastDrawn = 1;

      // Phase 2: Keyframes every 10th frame so scrubbing works immediately
      const keyframes: number[] = [];
      for (let i = 11; i <= TOTAL_FRAMES; i += 10) keyframes.push(i);
      keyframes.push(TOTAL_FRAMES);
      await Promise.all(keyframes.map((k) => loadFrame(k)));

      // Phase 3: Stream remaining frames with controlled concurrency (8 at a time)
      const rest: number[] = [];
      for (let i = 2; i <= TOTAL_FRAMES; i++) {
        if (!frames[i]) rest.push(i);
      }

      let cursor = 0;
      const worker = async () => {
        while (!cancelled && cursor < rest.length) {
          const next = rest[cursor++];
          await loadFrame(next, "low");
        }
      };
      await Promise.all(Array.from({ length: 8 }, worker));
    };
    preload();

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lastReportedProgress = -1;

    const updateTargetFromScroll = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
      targetFrame = 1 + raw * (TOTAL_FRAMES - 1);
      if (Math.abs(raw - lastReportedProgress) > 0.004) {
        lastReportedProgress = raw;
        setProgress(raw);
      }
    };

    window.addEventListener("scroll", updateTargetFromScroll, { passive: true });
    updateTargetFromScroll();

    const loop = () => {
      if (cancelled) return;
      const damping = prefersReduced ? 1 : 0.095;
      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) > 0.001) {
        currentFrame += diff * damping;
      } else {
        currentFrame = targetFrame;
      }

      if (Math.abs(currentFrame - lastDrawn) > 0.015 || lastDrawn < 0) {
        paintFrame(currentFrame);
        lastDrawn = currentFrame;
      }

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateTargetFromScroll);
    };
  }, []);

  const oIntro = progress < 0.16 ? 1 : Math.max(0, 1 - (progress - 0.16) / 0.1);
  const oBeat1 = beatOpacity(progress, 0.24, 0.30, 0.44, 0.51);
  const oBeat2 = beatOpacity(progress, 0.50, 0.56, 0.72, 0.79);
  const oBeat3 = progress > 0.78 ? Math.min(1, (progress - 0.78) / 0.08) : 0;

  return (
    <section ref={trackRef} id="home" className="cinema-track">
      <div className="cinema-sticky">
        <canvas
          ref={canvasRef}
          className="cinema-canvas"
          aria-label="Smooth scroll-driven portrait animation of Avishek Sarkar"
        />

        {/* Subtle obsidian edge vignette melting the frame seamlessly into the page */}
        <div className="cinema-vignette" aria-hidden="true" />

        {/* Beat 0: Opening title (frame 001+) */}
        <div
          className="cinema-beat cinema-beat-left"
          style={{
            opacity: oIntro,
            transform: `translateY(${(1 - oIntro) * -22}px)`,
            pointerEvents: oIntro > 0.2 ? "auto" : "none",
          }}
        >
          <p className="beat-kicker">Bangladesh Navy · EN-1</p>
          <h1 className="cinema-title">
            Avishek
            <br />
            Sarkar
          </h1>
          <p className="beat-sub">
            Marine electrical technology &amp; full-stack web craft.
          </p>
        </div>

        {/* Beat 1 */}
        <div
          className="cinema-beat cinema-beat-left"
          style={{
            opacity: oBeat1,
            transform: `translateY(${(1 - oBeat1) * 20}px)`,
            pointerEvents: "none",
          }}
        >
          <p className="beat-kicker">01 — Discipline</p>
          <h2 className="beat-heading">Built under pressure.</h2>
          <p className="beat-sub">
            Serving in the Bangladesh Navy since July 2019 (Batch 2019/B). NBCD,
            fire fighting &amp; damage control certified.
          </p>
        </div>

        {/* Beat 2 */}
        <div
          className="cinema-beat cinema-beat-right"
          style={{
            opacity: oBeat2,
            transform: `translateY(${(1 - oBeat2) * 20}px)`,
            pointerEvents: "none",
          }}
        >
          <p className="beat-kicker">02 — Engineering</p>
          <h2 className="beat-heading">Powered by curiosity.</h2>
          <p className="beat-sub">
            Diploma in Marine Electrical Technology at NIT — bridging power
            systems with modern digital tools.
          </p>
        </div>

        {/* Beat 3: Final resting beat leading straight into Work */}
        <div
          className="cinema-beat cinema-beat-left"
          style={{
            opacity: oBeat3,
            transform: `translateY(${(1 - oBeat3) * 18}px)`,
            pointerEvents: oBeat3 > 0.2 ? "auto" : "none",
          }}
        >
          <p className="beat-kicker">03 — Software &amp; AI</p>
          <h2 className="beat-heading">Shipped for the web.</h2>
          <p className="beat-sub">
            Next.js, PWAs, AI SEO tools, e-commerce &amp; Kotlin apps.
          </p>
          <a href="#work" className="beat-cta">
            <span>Selected Works</span>
            <ArrowDown size={15} />
          </a>
        </div>

        {/* Quiet scroll indicator + hairline frame progress */}
        <div
          className="cinema-scroll-cue"
          style={{ opacity: Math.max(0, 1 - progress * 14) }}
          aria-hidden="true"
        >
          <span>Scroll</span>
          <ArrowDown size={13} />
        </div>

        <div className="cinema-progress-rail" aria-hidden="true">
          <div
            className="cinema-progress-fill"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        {loadPct < 100 && (
          <div className="cinema-load-hint" aria-hidden="true">
            {PROFILE.shortName} · {loadPct}%
          </div>
        )}
      </div>
    </section>
  );
}
