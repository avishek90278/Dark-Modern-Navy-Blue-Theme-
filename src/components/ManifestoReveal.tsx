"use client";

import { useEffect, useRef, useState } from "react";

interface ManifestoRevealProps {
  text: string;
}

// Apple/Linear-grade scroll-linked word-by-word luminance reveal
export function ManifestoReveal({ text }: ManifestoRevealProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const [progress, setProgress] = useState(0);
  const words = text.split(" ");

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.88;
      const end = vh * 0.28;
      const raw = (start - rect.top) / Math.max(1, start - end);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <p ref={containerRef} className="manifesto-text">
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = (idx + 1.4) / words.length;
        const t = Math.max(0, Math.min(1, (progress - start) / (end - start)));
        return (
          <span
            key={`${word}-${idx}`}
            className="manifesto-word"
            style={{ opacity: 0.2 + t * 0.8 }}
          >
            {word}{" "}
          </span>
        );
      })}
    </p>
  );
}
