"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Copy,
  Globe,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { PROJECTS, type AccentMood, type Project } from "@/data/portfolio";

interface CommandLauncherProps {
  open: boolean;
  onClose: () => void;
  mood: AccentMood;
  onSetMood: (m: AccentMood) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  bengali: boolean;
  onToggleLang: () => void;
  onNavigate: (selector: string) => void;
  onSelectProject: (p: Project) => void;
  onCopyEmail: () => void;
  onTick: () => void;
}

interface CmdItem {
  id: string;
  label: string;
  group: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandLauncher({
  open,
  onClose,
  mood,
  onSetMood,
  soundOn,
  onToggleSound,
  bengali,
  onToggleLang,
  onNavigate,
  onSelectProject,
  onCopyEmail,
  onTick,
}: CommandLauncherProps) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items: CmdItem[] = useMemo(
    () => [
      { id: "nav-work", label: "Jump to Selected Work", group: "Navigate", icon: <ArrowUpRight size={14} />, run: () => onNavigate("#work") },
      { id: "nav-about", label: "Jump to About & Ledger", group: "Navigate", icon: <ArrowUpRight size={14} />, run: () => onNavigate("#about") },
      { id: "nav-contact", label: "Jump to Contact", group: "Navigate", icon: <ArrowUpRight size={14} />, run: () => onNavigate("#contact") },
      { id: "nav-top", label: "Back to top", group: "Navigate", icon: <ArrowUp size={14} />, run: () => onNavigate("#home") },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        label: `Open ${p.title}`,
        group: "Work",
        icon: <ArrowUpRight size={14} />,
        run: () => onSelectProject(p),
      })),
      { id: "mood-ice", label: `Atmosphere: Midnight Ice ${mood === "ice" ? "✓" : ""}`, group: "Mood", icon: <Sparkles size={14} />, run: () => onSetMood("ice") },
      { id: "mood-brass", label: `Atmosphere: Machined Brass ${mood === "brass" ? "✓" : ""}`, group: "Mood", icon: <Sparkles size={14} />, run: () => onSetMood("brass") },
      { id: "mood-crimson", label: `Atmosphere: Cinema Crimson ${mood === "crimson" ? "✓" : ""}`, group: "Mood", icon: <Sparkles size={14} />, run: () => onSetMood("crimson") },
      { id: "copy", label: "Copy Email Address", group: "Action", icon: <Copy size={14} />, run: onCopyEmail },
      { id: "lang", label: bengali ? "Switch Greeting to English" : "Switch Greeting to বাংলা", group: "Action", icon: <Globe size={14} />, run: onToggleLang },
      { id: "sound", label: soundOn ? "Mute UI Clicks" : "Enable Subtle UI Clicks", group: "Action", icon: soundOn ? <VolumeX size={14} /> : <Volume2 size={14} />, run: onToggleSound },
    ],
    [mood, soundOn, bengali, onNavigate, onSelectProject, onSetMood, onCopyEmail, onToggleLang, onToggleSound]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => (i + 1) % Math.max(1, filtered.length));
        onTick();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) => (i - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length));
        onTick();
      } else if (e.key === "Enter" && filtered[active]) {
        e.preventDefault();
        onTick();
        filtered[active].run();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, active, onClose, onTick]);

  if (!open) return null;

  return (
    <div className="cmd-overlay" onClick={onClose}>
      <div
        className="cmd-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Command launcher"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cmd-head">
          <Search size={15} opacity={0.55} />
          <input
            ref={inputRef}
            type="text"
            className="cmd-search"
            placeholder="Jump to project, switch shader mood, or run action..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
          />
          <span className="cmd-esc">ESC</span>
        </div>

        <div className="cmd-items">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching commands.</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="cmd-row"
                data-active={idx === active}
                onMouseEnter={() => setActive(idx)}
                onClick={() => {
                  onTick();
                  item.run();
                  onClose();
                }}
              >
                <span className="cmd-row-left">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                <span className="cmd-group">{item.group}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
