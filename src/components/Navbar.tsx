"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Command,
  Menu,
  Moon,
  Sun,
  Flame,
  Volume2,
  VolumeX,
  X,
  ArrowUpRight,
} from "lucide-react";
import type { ThemeMode } from "@/data/portfolio";
import { signalAudio } from "@/lib/sound";

interface NavbarProps {
  theme: ThemeMode;
  onCycleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenCommand: () => void;
}

const NAV_ITEMS = [
  { href: "#lab", label: "Signal Lab" },
  { href: "#works", label: "Works" },
  { href: "#craft", label: "Craft" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({
  theme,
  onCycleTheme,
  soundEnabled,
  onToggleSound,
  onOpenCommand,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const ThemeIcon = theme === "daylight" ? Sun : theme === "bridge" ? Flame : Moon;
  const themeLabel =
    theme === "abyssal"
      ? "Abyssal Navy"
      : theme === "daylight"
      ? "Chartroom Daylight"
      : "Bridge Night-Vision";

  return (
    <>
      <header className="nav-header">
        <nav className="nav-bar" aria-label="Primary navigation">
          <a
            href="#home"
            className="nav-brand"
            onClick={() => signalAudio.playClick(540)}
            aria-label="Avishek Sarkar Home"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="4"
                y="4"
                width="56"
                height="56"
                rx="16"
                fill="currentColor"
                fillOpacity="0.08"
                stroke="currentColor"
                strokeOpacity="0.24"
                strokeWidth="2"
              />
              <path
                d="M16 46L27 18L36 46"
                stroke="var(--accent)"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M21 36H32"
                stroke="var(--accent)"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              <path
                d="M44 17L35 33H43L37 47L49 29H41L44 17Z"
                fill="var(--brass)"
              />
            </svg>
            <span>Avishek</span>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav-link-item"
                  onClick={() => signalAudio.playClick(580)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-controls">
            <button
              id="nav-command-btn"
              type="button"
              className="nav-cmd-btn"
              onClick={() => {
                signalAudio.playClick(700);
                onOpenCommand();
              }}
              aria-label="Open command palette"
            >
              <Command size={14} />
              <span>Command</span>
              <kbd>⌘K</kbd>
            </button>

            <button
              id="nav-theme-btn"
              type="button"
              className="icon-ctrl-btn"
              onClick={() => {
                signalAudio.playClick(640);
                onCycleTheme();
              }}
              title={`Theme: ${themeLabel} (click to switch)`}
              aria-label={`Switch theme, current mode ${themeLabel}`}
            >
              <ThemeIcon size={15} />
            </button>

            <button
              id="nav-sound-btn"
              type="button"
              className="icon-ctrl-btn"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              title={soundEnabled ? "Sound effects on" : "Sound effects muted"}
              aria-label={soundEnabled ? "Mute UI sounds" : "Enable UI sounds"}
            >
              {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>

            <button
              id="nav-mobile-toggle"
              type="button"
              className="icon-ctrl-btn mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={16} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              className="mobile-drawer-panel"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <span className="eyebrow" style={{ margin: 0 }}>
                  Navigation
                </span>
                <button
                  type="button"
                  className="icon-ctrl-btn"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <X size={16} />
                </button>
              </div>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-drawer-link"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={18} opacity={0.5} />
                </a>
              ))}
              <button
                type="button"
                className="btn-solid"
                style={{ marginTop: 12, width: "100%" }}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
              >
                <Command size={15} /> Open Command Palette
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
