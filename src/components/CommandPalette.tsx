"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Compass,
  Copy,
  Flame,
  Moon,
  Palette,
  Radar,
  Search,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import type { ThemeMode } from "@/data/portfolio";
import { signalAudio } from "@/lib/sound";

export type LabTab = "breakers" | "sonar" | "pixels" | "terminal";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onSetTheme: (mode: ThemeMode) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onCopyEmail: () => void;
  onLaunchLab: (tab: LabTab) => void;
}

interface CommandAction {
  id: string;
  label: string;
  group: string;
  icon: React.ReactNode;
  keywords: string;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onSetTheme,
  soundEnabled,
  onToggleSound,
  onCopyEmail,
  onLaunchLab,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: "nav-works",
        label: "Jump to Selected Works",
        group: "Navigate",
        icon: <Compass size={15} />,
        keywords: "projects portfolio file-trans seo pulse examlense devy kotlin",
        run: () => document.querySelector("#works")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "nav-craft",
        label: "Jump to About & Capabilities",
        group: "Navigate",
        icon: <Compass size={15} />,
        keywords: "skills about marine electrical navy stack kotlin",
        run: () => document.querySelector("#craft")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "nav-journey",
        label: "Jump to Journey & Education",
        group: "Navigate",
        icon: <Compass size={15} />,
        keywords: "experience bangladesh navy en-1 nit diploma devsaround certifications",
        run: () => document.querySelector("#journey")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "nav-contact",
        label: "Jump to Contact Dispatch",
        group: "Navigate",
        icon: <Compass size={15} />,
        keywords: "email hire message social",
        run: () => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "lab-breakers",
        label: "Signal Lab: Circuit Breaker Bus",
        group: "Play",
        icon: <Zap size={15} />,
        keywords: "power simulator shipboard blackout switch",
        run: () => onLaunchLab("breakers"),
      },
      {
        id: "lab-sonar",
        label: "Signal Lab: Nautical Sonar Radar",
        group: "Play",
        icon: <Radar size={15} />,
        keywords: "ping sweep blips projects",
        run: () => onLaunchLab("sonar"),
      },
      {
        id: "lab-pixels",
        label: "Signal Lab: Generative Pixel Ribbon Canvas",
        group: "Play",
        icon: <Palette size={15} />,
        keywords: "paint draw art canvas save png devsaround",
        run: () => onLaunchLab("pixels"),
      },
      {
        id: "lab-terminal",
        label: "Signal Lab: Launch avi://shell Terminal",
        group: "Play",
        icon: <Terminal size={15} />,
        keywords: "cli shell command hacker ascii",
        run: () => onLaunchLab("terminal"),
      },
      {
        id: "theme-abyssal",
        label: `Lighting: Abyssal Navy ${theme === "abyssal" ? "(Active)" : ""}`,
        group: "Theme",
        icon: <Moon size={15} />,
        keywords: "dark blue ocean theme",
        run: () => onSetTheme("abyssal"),
      },
      {
        id: "theme-daylight",
        label: `Lighting: Chartroom Daylight ${theme === "daylight" ? "(Active)" : ""}`,
        group: "Theme",
        icon: <Sun size={15} />,
        keywords: "light mode paper drafting theme",
        run: () => onSetTheme("daylight"),
      },
      {
        id: "theme-bridge",
        label: `Lighting: Bridge Night-Vision ${theme === "bridge" ? "(Active)" : ""}`,
        group: "Theme",
        icon: <Flame size={15} />,
        keywords: "red night watch amber theme",
        run: () => onSetTheme("bridge"),
      },
      {
        id: "toggle-sound",
        label: soundEnabled ? "Mute UI Sound Effects" : "Enable UI Sound Effects",
        group: "System",
        icon: soundEnabled ? <VolumeX size={15} /> : <Volume2 size={15} />,
        keywords: "audio click sonar foley",
        run: () => onToggleSound(),
      },
      {
        id: "copy-email",
        label: "Copy Email: contact@avisheksarkar.com",
        group: "System",
        icon: <Copy size={15} />,
        keywords: "mail clipboard address",
        run: () => onCopyEmail(),
      },
    ],
    [theme, soundEnabled, onSetTheme, onToggleSound, onCopyEmail, onLaunchLab]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((idx) => (idx + 1) % Math.max(1, filtered.length));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((idx) =>
          (idx - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length)
        );
      } else if (e.key === "Enter" && filtered[activeIdx]) {
        e.preventDefault();
        signalAudio.playClick(720);
        filtered[activeIdx].run();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, activeIdx, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="cmd-panel"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            <div className="cmd-input-wrap">
              <Search size={17} opacity={0.5} />
              <input
                ref={inputRef}
                type="text"
                className="cmd-input"
                placeholder="Type a command, lab experiment, or theme..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
              />
              <span className="cmd-group-tag">ESC</span>
            </div>

            <div className="cmd-list">
              {filtered.length === 0 ? (
                <div
                  style={{
                    padding: "24px 16px",
                    textAlign: "center",
                    color: "var(--ink-muted)",
                    fontSize: "0.88rem",
                  }}
                >
                  No commands match “{query}”.
                </div>
              ) : (
                filtered.map((action, idx) => (
                  <button
                    key={action.id}
                    type="button"
                    className="cmd-item"
                    data-selected={idx === activeIdx}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => {
                      signalAudio.playClick(720);
                      action.run();
                      onClose();
                    }}
                  >
                    <span className="cmd-item-left">
                      {action.icon}
                      <span>{action.label}</span>
                    </span>
                    <span className="cmd-group-tag">{action.group}</span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
