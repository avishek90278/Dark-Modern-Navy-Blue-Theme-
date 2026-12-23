"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Command, Radio } from "lucide-react";
import { PROFILE, type ThemeMode } from "@/data/portfolio";
import { signalAudio } from "@/lib/sound";

interface CreativeFooterProps {
  theme: ThemeMode;
  onSetTheme: (mode: ThemeMode) => void;
  onOpenCommand: () => void;
  onNotify: (msg: string) => void;
}

// Morse code for "AVI" -> A: .-   V: ...-   I: ..
const MORSE_SEQUENCE: { on: boolean; ms: number; symbol?: string }[] = [
  { on: true, ms: 160, symbol: "·" }, { on: false, ms: 110 },
  { on: true, ms: 420, symbol: "—" }, { on: false, ms: 340 }, // A
  { on: true, ms: 160, symbol: "·" }, { on: false, ms: 110 },
  { on: true, ms: 160, symbol: "·" }, { on: false, ms: 110 },
  { on: true, ms: 160, symbol: "·" }, { on: false, ms: 110 },
  { on: true, ms: 420, symbol: "—" }, { on: false, ms: 340 }, // V
  { on: true, ms: 160, symbol: "·" }, { on: false, ms: 110 },
  { on: true, ms: 160, symbol: "·" }, { on: false, ms: 260 }, // I
];

const NAV_LINKS = [
  { label: "Signal Lab", href: "#lab" },
  { label: "Selected Works", href: "#works" },
  { label: "Craft & Stack", href: "#craft" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

const PROJECT_LINKS = [
  { label: "GitHub · avishek90278", href: PROFILE.github },
  { label: "File-trans (P2P PWA)", href: "https://github.com/avishek90278/File-trans" },
  { label: "ExamLense", href: "https://examlense.com/" },
  { label: "DevsAround", href: "https://devsaround.com" },
];

export function CreativeFooter({
  theme,
  onSetTheme,
  onOpenCommand,
  onNotify,
}: CreativeFooterProps) {
  const [lampOn, setLampOn] = useState(false);
  const [sending, setSending] = useState(false);
  const [morseTrail, setMorseTrail] = useState("· —   · · · —   · ·");
  const [spotX, setSpotX] = useState(50);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const flashSignalLamp = () => {
    if (sending) return;
    setSending(true);
    setMorseTrail("");
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];

    let elapsed = 0;
    let built = "";
    MORSE_SEQUENCE.forEach((step, idx) => {
      const id = window.setTimeout(() => {
        setLampOn(step.on);
        if (step.on) {
          signalAudio.playClick(step.ms > 300 ? 780 : 980);
          built += step.symbol ?? "";
          if (idx === 3 || idx === 11) built += "   ";
          setMorseTrail(built);
        }
      }, elapsed);
      timersRef.current.push(id);
      elapsed += step.ms;
    });

    const doneId = window.setTimeout(() => {
      setLampOn(false);
      setSending(false);
      setMorseTrail("· —   · · · —   · ·");
      onNotify("Aldis signal sent: AVI (·—  ···—  ··)");
    }, elapsed + 80);
    timersRef.current.push(doneId);
  };

  return (
    <footer className="creative-footer">
      <div className="shell">
        {/* Top Motto + Interactive Aldis Signal Lamp */}
        <div className="footer-top-deck">
          <div className="footer-motto-wrap">
            <span className="eyebrow" style={{ marginBottom: 12 }}>
              <span className="eyebrow-num">END OF LOG</span>
              <span>{PROFILE.org} · EN-1</span>
            </span>
            <p className="footer-motto">“{PROFILE.motto}”</p>
          </div>

          <div className="signal-lamp-card">
            <div className="signal-lamp-row">
              <div
                className="aldis-lens"
                data-lit={lampOn}
                aria-hidden="true"
              />
              <div>
                <div className="signal-lamp-title">Bridge Signal Lamp</div>
                <div className="signal-lamp-morse" aria-live="polite">
                  {sending ? `TX: ${morseTrail || "..."}` : `AVI · ${morseTrail}`}
                </div>
              </div>
            </div>

            <div className="signal-lamp-actions">
              <button
                id="footer-signal-btn"
                type="button"
                className="footer-lamp-btn"
                disabled={sending}
                onClick={flashSignalLamp}
              >
                <Radio size={14} />
                <span>{sending ? "Transmitting..." : "Flash AVI"}</span>
              </button>
              <button
                id="footer-top-btn"
                type="button"
                className="footer-top-btn"
                onClick={() => {
                  signalAudio.playClick(640);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <span>Return to Bridge</span>
                <ArrowUp size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* 3-Column Index */}
        <div className="footer-index-grid">
          <div className="footer-col">
            <div className="footer-col-title">Navigate</div>
            <ul className="footer-link-list">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => signalAudio.playClick(580)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-col-title">Outposts</div>
            <ul className="footer-link-list">
              {PROJECT_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer">
                    <span>{l.label}</span>
                    <ArrowUpRight size={13} opacity={0.55} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-col-title">Station & Lighting</div>
            <p className="footer-station-line">{PROFILE.location}</p>
            <p className="footer-station-sub">
              {PROFILE.rank} · Batch {PROFILE.batch}
            </p>
            <div className="footer-theme-pills">
              {(["abyssal", "daylight", "bridge"] as ThemeMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  className="footer-mode-pill"
                  data-active={theme === m}
                  onClick={() => {
                    signalAudio.playClick(640);
                    onSetTheme(m);
                  }}
                >
                  {m}
                </button>
              ))}
              <button
                type="button"
                className="footer-mode-pill"
                onClick={() => {
                  signalAudio.playClick(700);
                  onOpenCommand();
                }}
              >
                <Command size={11} /> K
              </button>
            </div>
          </div>
        </div>

        {/* Monumental Edge-to-Edge Kinetic Wordmark */}
        <div
          className="footer-wordmark-wrap"
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setSpotX(((e.clientX - rect.left) / rect.width) * 100);
          }}
          style={{ "--sx": `${spotX}%` } as React.CSSProperties}
          aria-hidden="true"
        >
          <span className="footer-wordmark">AVISHEK SARKAR</span>
        </div>

        {/* Slim Sign-off Line */}
        <div className="footer-bottom-bar">
          <span>© 2027 {PROFILE.name} ({PROFILE.shortName})</span>
          <span className="footer-mono">
            {PROFILE.coordinates} · Next.js · WebGL · Vercel
          </span>
        </div>
      </div>
    </footer>
  );
}
