"use client";

import { useRef, useState } from "react";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  id?: string;
  type?: "button" | "submit";
  strength?: number;
}

export function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  id,
  type = "button",
  strength = 0.24,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setOffset({
      x: (e.clientX - (rect.left + rect.width / 2)) * strength,
      y: (e.clientY - (rect.top + rect.height / 2)) * strength,
    });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  if (href) {
    return (
      <div
        ref={ref}
        className="magnetic-wrap"
        onPointerMove={handleMove}
        onPointerLeave={reset}
      >
        <a
          id={id}
          href={href}
          className={className}
          style={style}
          onClick={onClick}
        >
          {children}
        </a>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="magnetic-wrap"
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      <button
        id={id}
        type={type}
        className={className}
        style={style}
        onClick={onClick}
      >
        {children}
      </button>
    </div>
  );
}
