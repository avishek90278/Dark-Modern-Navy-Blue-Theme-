"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Palette,
  Radar,
  RotateCcw,
  Terminal,
  Trash2,
  Zap,
} from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  RADAR_BLIPS,
  type ProjectItem,
  type RadarBlip,
  type ThemeMode,
} from "@/data/portfolio";
import type { LabTab } from "./CommandPalette";
import { signalAudio } from "@/lib/sound";

interface SignalLabProps {
  activeTab: LabTab;
  onTabChange: (tab: LabTab) => void;
  blackout: boolean;
  onBlackoutChange: (next: boolean) => void;
  theme: ThemeMode;
  onSetTheme: (mode: ThemeMode) => void;
  onOpenProject: (project: ProjectItem) => void;
  onNotify: (msg: string) => void;
  onCopyEmail: () => void;
}

interface BreakerState {
  master: boolean;
  radar: boolean;
  nav: boolean;
  web: boolean;
  ai: boolean;
  studio: boolean;
}

const BREAKERS: {
  key: keyof BreakerState;
  code: string;
  label: string;
  kw: number;
  desc: string;
  master?: boolean;
}[] = [
  { key: "master", code: "BUS-00", label: "Main Generator", kw: 0, desc: "440V shipboard master supply", master: true },
  { key: "radar", code: "CB-01", label: "Radar & Sonar", kw: 14.2, desc: "Bridge sweep & echo tracking" },
  { key: "nav", code: "CB-02", label: "NIT Power Lab", kw: 8.6, desc: "Marine electrical diploma bus" },
  { key: "web", code: "CB-03", label: "File-trans PWA", kw: 11.4, desc: "Peer-to-peer local Vercel app" },
  { key: "ai", code: "CB-04", label: "SEO Pulse AI", kw: 18.8, desc: "Groq & You.com API pipeline" },
  { key: "studio", code: "CB-05", label: "DevsAround Core", kw: 9.5, desc: "WordPress, Shopify & Next.js" },
];

const LAB_TABS: { id: LabTab; label: string; icon: React.ReactNode }[] = [
  { id: "breakers", label: "Power Bus", icon: <Zap size={14} /> },
  { id: "sonar", label: "Sonar Radar", icon: <Radar size={14} /> },
  { id: "pixels", label: "Pixel Studio", icon: <Palette size={14} /> },
  { id: "terminal", label: "avi://shell", icon: <Terminal size={14} /> },
];

export function SignalLab({
  activeTab,
  onTabChange,
  blackout,
  onBlackoutChange,
  theme,
  onSetTheme,
  onOpenProject,
  onNotify,
  onCopyEmail,
}: SignalLabProps) {
  const [breakers, setBreakers] = useState<BreakerState>({
    master: true,
    radar: true,
    nav: true,
    web: true,
    ai: true,
    studio: true,
  });

  // Keep master breaker synced if user clicks global "Restore Main Gen" banner
  useEffect(() => {
    setBreakers((prev) =>
      prev.master === !blackout ? prev : { ...prev, master: !blackout }
    );
  }, [blackout]);

  const toggleBreaker = (key: keyof BreakerState) => {
    setBreakers((prev) => {
      const nextVal = !prev[key];
      const next = { ...prev, [key]: nextVal };
      signalAudio.playBreaker(nextVal);
      if (key === "master") {
        onBlackoutChange(!nextVal);
        onNotify(
          nextVal
            ? "Main generator online — 440V bus restored"
            : "Aux battery engaged — flip BUS-00 to restore"
        );
      }
      return next;
    });
  };

  const activeKw = breakers.master
    ? BREAKERS.reduce((sum, b) => (breakers[b.key] ? sum + b.kw : sum), 0)
    : 1.8;
  const voltage = breakers.master ? 440 : 24;
  const freq = breakers.master ? "60.0 Hz" : "DC AUX";

  return (
    <section id="lab" className="section-band">
      <div className="shell">
        <div className="section-head">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-num">01</span>
              <span>Interactive Playground</span>
            </div>
            <h2 className="section-heading">
              The Signal <span className="serif-italic">Lab</span>
            </h2>
          </div>
          <p className="section-lead">
            Don’t just read my résumé — play with it. Flip shipboard breakers, ping
            the sonar array, paint generative pixel ribbons, or steer the whole site
            from the shell.
          </p>
        </div>

        <div className="lab-shell">
          <div className="lab-topbar">
            <div className="lab-tabs" role="tablist" aria-label="Signal Lab modes">
              {LAB_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`lab-tab-${tab.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    className="lab-tab"
                    data-active={isActive}
                    onClick={() => {
                      signalAudio.playClick(640);
                      onTabChange(tab.id);
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="labTabPill"
                        className="lab-tab-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="lab-tab-label">
                      {tab.icon}
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="lab-status-meta">
              <span>BUS {voltage}V</span>
              <span>·</span>
              <span>{freq}</span>
              <span>·</span>
              <span>{activeKw.toFixed(1)} kW</span>
            </div>
          </div>

          <div className="lab-body">
            <AnimatePresence mode="wait">
              {activeTab === "breakers" && (
                <motion.div
                  key="breakers"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                >
                  <BreakerView
                    breakers={breakers}
                    onToggle={toggleBreaker}
                    voltage={voltage}
                    freq={freq}
                    activeKw={activeKw}
                  />
                </motion.div>
              )}
              {activeTab === "sonar" && (
                <motion.div
                  key="sonar"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                >
                  <SonarView
                    theme={theme}
                    blackout={blackout}
                    onOpenProject={onOpenProject}
                  />
                </motion.div>
              )}
              {activeTab === "pixels" && (
                <motion.div
                  key="pixels"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                >
                  <PixelStudioView onNotify={onNotify} />
                </motion.div>
              )}
              {activeTab === "terminal" && (
                <motion.div
                  key="terminal"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                >
                  <TerminalView
                    theme={theme}
                    onSetTheme={onSetTheme}
                    onOpenProject={onOpenProject}
                    onCopyEmail={onCopyEmail}
                    onTabChange={onTabChange}
                    onToggleBlackout={() => toggleBreaker("master")}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── 1. Circuit Breaker Bus Simulator ─────────────────────────────────── */
function BreakerView({
  breakers,
  onToggle,
  voltage,
  freq,
  activeKw,
}: {
  breakers: BreakerState;
  onToggle: (key: keyof BreakerState) => void;
  voltage: number;
  freq: string;
  activeKw: number;
}) {
  const branches: { key: keyof BreakerState; x: number; label: string }[] = [
    { key: "radar", x: 52, label: "RAD" },
    { key: "nav", x: 130, label: "NAV" },
    { key: "web", x: 208, label: "WEB" },
    { key: "ai", x: 286, label: "AI" },
    { key: "studio", x: 364, label: "DEV" },
  ];

  return (
    <div className="breaker-layout">
      <div>
        <div className="breaker-readouts">
          <div className="readout-box">
            <div className="readout-label">Bus Voltage</div>
            <div
              className="readout-value"
              style={{ color: breakers.master ? "var(--ink)" : "var(--signal-alert)" }}
            >
              {voltage}V
            </div>
          </div>
          <div className="readout-box">
            <div className="readout-label">Frequency</div>
            <div className="readout-value">{freq}</div>
          </div>
          <div className="readout-box">
            <div className="readout-label">Active Load</div>
            <div className="readout-value">{activeKw.toFixed(1)} kW</div>
          </div>
        </div>

        <div className="breaker-schematic-wrap">
          <svg
            viewBox="0 0 416 205"
            width="100%"
            role="img"
            aria-label="Live shipboard electrical bus diagram"
          >
            {/* Generator Node */}
            <rect
              x="148"
              y="12"
              width="120"
              height="36"
              rx="10"
              fill="var(--bg-panel-solid)"
              stroke={breakers.master ? "var(--brass)" : "var(--signal-alert)"}
              strokeWidth="1.5"
            />
            <text
              x="208"
              y="34"
              textAnchor="middle"
              fill="var(--ink)"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
            >
              {breakers.master ? "GEN-01 · ON" : "AUX BATT · 24V"}
            </text>

            {/* Main Feeder */}
            <line
              x1="208"
              y1="48"
              x2="208"
              y2="82"
              stroke={breakers.master ? "var(--brass)" : "var(--signal-alert)"}
              strokeWidth="2.5"
              className={breakers.master ? "circuit-line" : undefined}
            />

            {/* Horizontal Main Bus Bar */}
            <line
              x1="52"
              y1="82"
              x2="364"
              y2="82"
              stroke={breakers.master ? "var(--accent)" : "var(--line-strong)"}
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Sub-branches */}
            {branches.map((br) => {
              const live = breakers.master && breakers[br.key];
              return (
                <g key={br.key}>
                  <line
                    x1={br.x}
                    y1="82"
                    x2={br.x}
                    y2="132"
                    stroke={live ? "var(--accent)" : "var(--line)"}
                    strokeWidth={live ? "2.2" : "1.5"}
                    className={live ? "circuit-line" : undefined}
                  />
                  <circle
                    cx={br.x}
                    cy="82"
                    r="3.5"
                    fill={live ? "var(--accent)" : "var(--ink-muted)"}
                  />
                  <rect
                    x={br.x - 28}
                    y="134"
                    width="56"
                    height="46"
                    rx="10"
                    fill="var(--bg-panel-solid)"
                    stroke={live ? "var(--accent)" : "var(--line)"}
                    strokeWidth="1.4"
                  />
                  <circle
                    cx={br.x}
                    cy="150"
                    r="4"
                    fill={live ? "var(--signal-ok)" : "var(--ink-muted)"}
                  />
                  <text
                    x={br.x}
                    y="169"
                    textAnchor="middle"
                    fill={live ? "var(--ink)" : "var(--ink-muted)"}
                    fontSize="10"
                    fontFamily="var(--font-mono), monospace"
                  >
                    {br.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="breaker-grid">
        {BREAKERS.map((b) => {
          const isOn = breakers[b.key];
          const energized = b.master ? isOn : breakers.master && isOn;
          return (
            <button
              key={b.key}
              id={`breaker-${b.key}`}
              type="button"
              className="breaker-switch"
              data-on={energized}
              aria-pressed={isOn}
              onClick={() => onToggle(b.key)}
            >
              <div className="breaker-switch-top">
                <span className="breaker-code">{b.code}</span>
                <span
                  className="toggle-track"
                  data-on={isOn}
                  data-master={b.master ? "true" : "false"}
                >
                  <span className="toggle-thumb" />
                </span>
              </div>
              <div className="breaker-name">{b.label}</div>
              <div className="breaker-load">
                {b.master
                  ? isOn
                    ? "Try switching off → Dark Ship"
                    : "Emergency mode active!"
                  : `${energized ? "ONLINE" : "ISOLATED"} · ${b.kw} kW`}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─── 2. Nautical Sonar Radar Sweep ────────────────────────────────────── */
function SonarView({
  theme,
  blackout,
  onOpenProject,
}: {
  theme: ThemeMode;
  blackout: boolean;
  onOpenProject: (project: ProjectItem) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selected, setSelected] = useState<RadarBlip>(RADAR_BLIPS[0]);
  const pingRef = useRef<{ x: number; y: number; start: number } | null>(null);
  const themeRef = useRef({ theme, blackout });
  const selectedRef = useRef(selected.id);

  useEffect(() => {
    themeRef.current = { theme, blackout };
  }, [theme, blackout]);

  useEffect(() => {
    selectedRef.current = selected.id;
  }, [selected]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const size = 440;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const maxR = size * 0.46;

    const draw = (ms: number) => {
      const t = ms / 1000;
      const angle = (t * 0.9) % (Math.PI * 2);
      const { theme: tm, blackout: bo } = themeRef.current;

      const accent = bo
        ? "255, 107, 91"
        : tm === "daylight"
        ? "0, 111, 158"
        : tm === "bridge"
        ? "255, 142, 82"
        : "82, 209, 255";
      const brass = bo
        ? "255, 160, 110"
        : tm === "daylight"
        ? "168, 108, 20"
        : "242, 185, 99";

      ctx.clearRect(0, 0, size, size);

      // Range rings & crosshairs
      ctx.strokeStyle = `rgba(${accent}, 0.2)`;
      ctx.lineWidth = 1;
      [0.25, 0.5, 0.75, 1].forEach((r) => {
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * r, 0, Math.PI * 2);
        ctx.stroke();
      });

      ctx.beginPath();
      ctx.moveTo(cx - maxR, cy);
      ctx.lineTo(cx + maxR, cy);
      ctx.moveTo(cx, cy - maxR);
      ctx.lineTo(cx, cy + maxR);
      ctx.stroke();

      // Sweep wedge trail
      for (let i = 0; i < 24; i++) {
        const a0 = angle - i * 0.032;
        const a1 = a0 + 0.034;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, maxR, a0, a1);
        ctx.closePath();
        ctx.fillStyle = `rgba(${accent}, ${(1 - i / 24) * 0.16})`;
        ctx.fill();
      }

      // Sweep needle
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * maxR, cy + Math.sin(angle) * maxR);
      ctx.strokeStyle = `rgba(${accent}, 0.85)`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Interactive ping ring
      if (pingRef.current) {
        const age = t - pingRef.current.start;
        if (age < 1.8) {
          ctx.beginPath();
          ctx.arc(pingRef.current.x, pingRef.current.y, age * 180, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${brass}, ${Math.max(0, 1 - age / 1.8) * 0.85})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        } else {
          pingRef.current = null;
        }
      }

      // Blips
      RADAR_BLIPS.forEach((b) => {
        const rad = (b.angleDeg * Math.PI) / 180;
        const bx = cx + Math.cos(rad) * maxR * b.radius;
        const by = cy + Math.sin(rad) * maxR * b.radius;
        const diff = (angle - rad + Math.PI * 4) % (Math.PI * 2);
        const echo = Math.max(0.28, 1 - diff / 3.8);
        const isSel = selectedRef.current === b.id;

        ctx.beginPath();
        ctx.arc(bx, by, isSel ? 12 : 8 * echo + 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${b.kind === "project" ? accent : brass}, ${isSel ? 0.3 : echo * 0.25})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(bx, by, isSel ? 5 : 3.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${b.kind === "project" ? accent : brass}, ${isSel ? 1 : 0.6 + echo * 0.4})`;
        ctx.fill();
      });

      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 440;
    const y = ((e.clientY - rect.top) / rect.height) * 440;
    pingRef.current = { x, y, start: performance.now() / 1000 };
    signalAudio.playSonarPing();

    // Select nearest blip
    const cx = 220;
    const cy = 220;
    const maxR = 440 * 0.46;
    let closest = RADAR_BLIPS[0];
    let bestD = Infinity;
    for (const b of RADAR_BLIPS) {
      const rad = (b.angleDeg * Math.PI) / 180;
      const bx = cx + Math.cos(rad) * maxR * b.radius;
      const by = cy + Math.sin(rad) * maxR * b.radius;
      const d = Math.hypot(x - bx, y - by);
      if (d < bestD) {
        bestD = d;
        closest = b;
      }
    }
    setSelected(closest);
  };

  const matchedProject = selected.projectId
    ? PROJECTS.find((p) => p.id === selected.projectId)
    : undefined;

  return (
    <div className="sonar-layout">
      <div className="sonar-canvas-wrap">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          role="img"
          aria-label="Interactive sonar radar showing projects and capabilities"
        />
      </div>

      <div>
        <div className="eyebrow" style={{ marginBottom: 8 }}>
          <span className="eyebrow-num">BEARING {String(selected.angleDeg).padStart(3, "0")}°</span>
          <span>RANGE {(selected.radius * 12).toFixed(1)} NM</span>
        </div>
        <h3
          style={{
            fontFamily: "var(--font-display), sans-serif",
            fontSize: "1.9rem",
            letterSpacing: "-0.03em",
            marginBottom: 6,
          }}
        >
          {selected.label}
        </h3>
        <p style={{ color: "var(--ink-secondary)", marginBottom: 16 }}>
          {selected.sublabel} — click anywhere on the radar dial to send an active
          sonar ping and lock onto the nearest signal.
        </p>

        {matchedProject && (
          <button
            type="button"
            className="btn-solid"
            onClick={() => {
              signalAudio.playClick(680);
              onOpenProject(matchedProject);
            }}
          >
            <span>Open Case Study</span>
            <ArrowUpRight size={15} />
          </button>
        )}

        <div className="sonar-blip-list">
          {RADAR_BLIPS.map((b) => (
            <button
              key={b.id}
              type="button"
              className="sonar-blip-btn"
              data-active={selected.id === b.id}
              onClick={() => {
                setSelected(b);
                signalAudio.playSonarPing();
              }}
            >
              <div
                style={{
                  fontWeight: 600,
                  fontSize: "0.86rem",
                  marginBottom: 2,
                }}
              >
                {b.label}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.69rem",
                  color: "var(--ink-muted)",
                }}
              >
                {String(b.angleDeg).padStart(3, "0")}° · {b.sublabel}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── 3. Generative Pixel Ribbon Studio ────────────────────────────────── */
const PALETTES = [
  { id: "ice", label: "Signal Ice", colors: ["#52d1ff", "#a7e8ff", "#2196c4"] },
  { id: "brass", label: "Brass Ember", colors: ["#f2b963", "#ffdba1", "#d97a36"] },
  { id: "seafoam", label: "Seafoam", colors: ["#46d99a", "#52d1ff", "#b8f2e1"] },
];

function PixelStudioView({ onNotify }: { onNotify: (msg: string) => void }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [paletteId, setPaletteId] = useState("ice");
  const [symmetry, setSymmetry] = useState<1 | 2 | 4>(2);
  const drawingRef = useRef<{ active: boolean; lx: number; ly: number }>({
    active: false,
    lx: 0,
    ly: 0,
  });
  const stepRef = useRef(0);

  const seedCanvas = (canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = "#040911";
    ctx.fillRect(0, 0, w, h);

    // Subtle welcome generative wave ribbon
    ctx.save();
    for (let i = 0; i < 42; i++) {
      const t = i / 41;
      const x = w * 0.14 + t * w * 0.72;
      const y = h * 0.5 + Math.sin(t * Math.PI * 2.4) * h * 0.24;
      const r = 10 + Math.sin(t * Math.PI) * 34;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, i % 5 === 0 ? "rgba(242,185,99,0.22)" : "rgba(82,209,255,0.22)");
      g.addColorStop(1, "rgba(4,9,17,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(600, Math.floor(rect.width * 1.5));
    canvas.height = Math.max(360, Math.floor(rect.height * 1.5));
    seedCanvas(canvas);
  }, []);

  const strokePoint = (x: number, y: number, speed: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pal = PALETTES.find((p) => p.id === paletteId) || PALETTES[0];
    const color = pal.colors[stepRef.current % pal.colors.length];
    stepRef.current += 1;

    const w = canvas.width;
    const h = canvas.height;
    const radius = Math.min(34, Math.max(7, 8 + speed * 0.45));

    const pts: [number, number][] = [[x, y]];
    if (symmetry >= 2) pts.push([w - x, y]);
    if (symmetry === 4) pts.push([x, h - y], [w - x, h - y]);

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const [px, py] of pts) {
      const grad = ctx.createRadialGradient(px, py, 0, px, py, radius);
      grad.addColorStop(0, `${color}aa`);
      grad.addColorStop(0.4, `${color}38`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const toCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#040911";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    signalAudio.playClick(420);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = "avishek-signal-art.png";
    a.click();
    signalAudio.playBootChime();
    onNotify("Artwork saved as avishek-signal-art.png");
  };

  return (
    <div>
      <div className="paint-toolbar">
        <div className="paint-controls">
          {PALETTES.map((p) => (
            <button
              key={p.id}
              type="button"
              className="palette-swatch-btn"
              data-active={paletteId === p.id}
              onClick={() => {
                setPaletteId(p.id);
                signalAudio.playClick(600);
              }}
            >
              <span className="swatch-dot" style={{ background: p.colors[0] }} />
              {p.label}
            </button>
          ))}
          <button
            type="button"
            className="palette-swatch-btn"
            data-active={symmetry > 1}
            onClick={() => {
              setSymmetry((s) => (s === 1 ? 2 : s === 2 ? 4 : 1));
              signalAudio.playClick(740);
            }}
          >
            Symmetry {symmetry}×
          </button>
        </div>

        <div className="paint-controls">
          <button type="button" className="palette-swatch-btn" onClick={handleClear}>
            <Trash2 size={13} /> Clear
          </button>
          <button
            type="button"
            className="palette-swatch-btn"
            onClick={() => {
              if (canvasRef.current) seedCanvas(canvasRef.current);
              signalAudio.playClick(560);
            }}
          >
            <RotateCcw size={13} /> Reset Wave
          </button>
          <button type="button" className="btn-solid" style={{ padding: "8px 15px", fontSize: "0.8rem" }} onClick={handleDownload}>
            <Download size={13} /> Save PNG
          </button>
        </div>
      </div>

      <div className="paint-canvas-frame">
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            const pt = toCanvasCoords(e);
            drawingRef.current = { active: true, lx: pt.x, ly: pt.y };
            strokePoint(pt.x, pt.y, 12);
          }}
          onPointerMove={(e) => {
            if (!drawingRef.current.active) return;
            const pt = toCanvasCoords(e);
            const d = Math.hypot(pt.x - drawingRef.current.lx, pt.y - drawingRef.current.ly);
            const steps = Math.max(1, Math.floor(d / 6));
            for (let i = 1; i <= steps; i++) {
              const t = i / steps;
              strokePoint(
                drawingRef.current.lx + (pt.x - drawingRef.current.lx) * t,
                drawingRef.current.ly + (pt.y - drawingRef.current.ly) * t,
                d
              );
            }
            drawingRef.current.lx = pt.x;
            drawingRef.current.ly = pt.y;
          }}
          onPointerUp={() => {
            drawingRef.current.active = false;
          }}
          onPointerCancel={() => {
            drawingRef.current.active = false;
          }}
          aria-label="Interactive generative pixel ribbon drawing canvas"
        />
        <span className="paint-hint">
          Drag to paint light ribbons · “{PROFILE.motto}”
        </span>
      </div>
    </div>
  );
}

/* ─── 4. Interactive Shell Terminal (avi://shell) ──────────────────────── */
interface TermLine {
  id: number;
  kind: "cmd" | "out" | "accent" | "muted" | "ascii";
  text: string;
}

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "projects",
  "ship",
  "theme bridge",
  "theme daylight",
  "theme abyssal",
  "ping",
];

function TerminalView({
  theme,
  onSetTheme,
  onOpenProject,
  onCopyEmail,
  onTabChange,
  onToggleBlackout,
}: {
  theme: ThemeMode;
  onSetTheme: (mode: ThemeMode) => void;
  onOpenProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
  onTabChange: (tab: LabTab) => void;
  onToggleBlackout: () => void;
}) {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TermLine[]>([
    { id: 1, kind: "accent", text: "avi://shell v2.7 — Signal Lab Interactive Terminal" },
    { id: 2, kind: "muted", text: "Type 'help' or tap a command chip below to steer the portfolio." },
  ]);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const nextIdRef = useRef(3);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  const append = (entries: Omit<TermLine, "id">[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((e) => ({ ...e, id: nextIdRef.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    signalAudio.playClick(660);

    if (cmd === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    append([{ kind: "cmd", text: `avi@signal:~$ ${raw.trim()}` }]);

    if (cmd === "help") {
      append([
        { kind: "accent", text: "Available commands:" },
        { kind: "out", text: "  whoami          — Profile summary, rank & station" },
        { kind: "out", text: "  projects        — List builds (or: open file-trans)" },
        { kind: "out", text: "  navy            — Bangladesh Navy EN-1 service record" },
        { kind: "out", text: "  nit             — Diploma in Marine Electrical Tech" },
        { kind: "out", text: "  devsaround      — Web dev initiative (2024–2025)" },
        { kind: "out", text: "  motto           — Personal motto" },
        { kind: "out", text: "  theme <mode>    — abyssal | daylight | bridge" },
        { kind: "out", text: "  blackout        — Toggle Dark Ship emergency state" },
        { kind: "out", text: "  sonar | pixels  — Switch Signal Lab mode" },
        { kind: "out", text: "  ping            — Emit active acoustic sonar ping" },
        { kind: "out", text: "  ship            — Render BNS · AVI-01 vessel ASCII" },
        { kind: "out", text: "  contact | copy  — Copy contact@avisheksarkar.com" },
        { kind: "out", text: "  clear           — Reset terminal buffer" },
      ]);
    } else if (cmd === "whoami") {
      append([
        { kind: "out", text: `${PROFILE.name} (${PROFILE.shortName}) — ${PROFILE.rank}` },
        { kind: "muted", text: `Base: ${PROFILE.location} (${PROFILE.coordinates}) · DOB: ${PROFILE.dob}` },
      ]);
    } else if (cmd === "projects") {
      PROJECTS.forEach((p) => {
        append([{ kind: "out", text: `  [${p.index}] ${p.title.padEnd(26)} ${p.status}` }]);
      });
      append([{ kind: "muted", text: "Tip: try 'open file-trans' or 'open pulse'" }]);
    } else if (cmd.startsWith("open ")) {
      const target = cmd.replace("open ", "").trim();
      const found = PROJECTS.find(
        (p) => p.id.includes(target) || p.title.toLowerCase().includes(target)
      );
      if (found) {
        append([{ kind: "accent", text: `Opening case study: ${found.title}...` }]);
        onOpenProject(found);
      } else {
        append([{ kind: "muted", text: `No project found matching '${target}'.` }]);
      }
    } else if (cmd === "navy" || cmd === "coastguard") {
      append([
        { kind: "accent", text: "Bangladesh Navy — EN-1 (Electrician 1, Grade 14)" },
        { kind: "out", text: "Serving since 1 July 2019 (Batch 2019/B). Previously Able Seaman (AB, Grade 16). NBCD, Fire Fighting & Disaster Management certified." },
      ]);
    } else if (cmd === "nit") {
      append([
        { kind: "accent", text: "Naval Institute of Technology (NIT)" },
        { kind: "out", text: "Diploma in Marine Electrical Technology · Batch LEN 'Q' 2026 (Started Aug 2026)." },
      ]);
    } else if (cmd === "devsaround") {
      append([
        { kind: "accent", text: "DevsAround (devsaround.com) — Jan 2024 to Dec 2025" },
        { kind: "out", text: "Founder & Full-Stack Web Developer: WordPress, WooCommerce, Shopify, Next.js & technical SEO." },
      ]);
    } else if (cmd === "motto") {
      append([{ kind: "accent", text: `“${PROFILE.motto}”` }]);
    } else if (cmd.startsWith("theme ")) {
      const m = cmd.replace("theme ", "").trim();
      if (m === "abyssal" || m === "daylight" || m === "bridge") {
        onSetTheme(m);
        append([{ kind: "accent", text: `Switched lighting rig to '${m}'.` }]);
      } else {
        append([{ kind: "muted", text: "Valid themes: abyssal, daylight, bridge" }]);
      }
    } else if (cmd === "blackout") {
      onToggleBlackout();
      append([{ kind: "accent", text: "Toggled main generator BUS-00." }]);
    } else if (cmd === "sonar") {
      onTabChange("sonar");
    } else if (cmd === "pixels") {
      onTabChange("pixels");
    } else if (cmd === "ping") {
      signalAudio.playSonarPing();
      append([{ kind: "accent", text: "PING transmitted... echo returned at 4.2 nm (bearing 038° — File-trans PWA)" }]);
    } else if (cmd === "ship") {
      append([
        {
          kind: "ascii",
          text: [
            "              |    |    |",
            "             )_)  )_)  )_)",
            "            )___))___))___)\\",
            "        ____|____|____|____\\\\__",
            "   ----\\   BNS · AVI-01        /----",
            "  ^^^^^ ^^^^^^^^^^^^^^^^^^^^^^^^ ^^^^^",
          ].join("\n"),
        },
      ]);
    } else if (cmd === "contact" || cmd === "copy") {
      onCopyEmail();
      append([{ kind: "accent", text: `Copied ${PROFILE.email} to clipboard.` }]);
    } else {
      append([{ kind: "muted", text: `Command not recognized: '${raw.trim()}'. Type 'help' for options.` }]);
    }
    setInput("");
  };

  return (
    <div>
      <div className="terminal-frame">
        <div className="terminal-header">
          <span>
            avi://shell
            <span className="terminal-header-sub"> · interactive bridge console</span>
          </span>
          <span>theme:{theme}</span>
        </div>
        <div ref={scrollRef} className="terminal-scroll">
          {lines.map((line) => (
            <div key={line.id} className="terminal-line" data-kind={line.kind}>
              {line.text}
            </div>
          ))}
        </div>
        <form
          className="terminal-input-row"
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
        >
          <span className="terminal-prompt">avi@signal:~$</span>
          <input
            type="text"
            className="terminal-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type 'help' or 'ship'..."
            aria-label="Interactive terminal input"
          />
        </form>
      </div>
      <div className="terminal-chips">
        {QUICK_COMMANDS.map((c) => (
          <button
            key={c}
            type="button"
            className="terminal-chip"
            onClick={() => runCommand(c)}
          >
            $ {c}
          </button>
        ))}
      </div>
    </div>
  );
}
