"use client";

import { useEffect, useRef } from "react";
import { MARQUEE_ITEMS } from "@/data/portfolio";

interface VelocityMarqueeProps {
  velocityRef: React.MutableRefObject<number>;
}

// Whisper-quiet hairline ticker whose speed and direction react to scroll velocity
export function VelocityMarquee({ velocityRef }: VelocityMarqueeProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let offset = 0;
    let rafId = 0;

    const tick = () => {
      const el = trackRef.current;
      if (el && !pausedRef.current) {
        const half = el.scrollWidth / 2;
        if (half > 0) {
          const boost = Math.max(-6, Math.min(6, velocityRef.current * 0.22));
          offset -= 0.45 + boost;
          if (offset <= -half) offset += half;
          if (offset > 0) offset -= half;
          el.style.transform = `translate3d(${offset}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [velocityRef]);

  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="marquee-band"
      aria-hidden="true"
      onPointerEnter={() => {
        pausedRef.current = true;
      }}
      onPointerLeave={() => {
        pausedRef.current = false;
      }}
    >
      <div ref={trackRef} className="marquee-track">
        {items.map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item">
            <span>{item}</span>
            <span className="marquee-dot">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
