"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { AlertTriangle, Check } from "lucide-react";
import { PROFILE, type ProjectItem, type ThemeMode } from "@/data/portfolio";
import { signalAudio } from "@/lib/sound";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { SignalLab } from "./SignalLab";
import { WorksSection } from "./WorksSection";
import { CraftSection } from "./CraftSection";
import { JourneySection } from "./JourneySection";
import { OffDutySection } from "./OffDutySection";
import { ContactSection } from "./ContactSection";
import { CreativeFooter } from "./CreativeFooter";
import { CommandPalette, type LabTab } from "./CommandPalette";

const THEME_ORDER: ThemeMode[] = ["abyssal", "daylight", "bridge"];

export function PortfolioApp() {
  const [theme, setTheme] = useState<ThemeMode>("abyssal");
  const [blackout, setBlackout] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [labTab, setLabTab] = useState<LabTab>("breakers");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-blackout",
      blackout ? "true" : "false"
    );
  }, [blackout]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const cycleTheme = useCallback(() => {
    setTheme((curr) => {
      const next = THEME_ORDER[(THEME_ORDER.indexOf(curr) + 1) % THEME_ORDER.length];
      notify(
        next === "abyssal"
          ? "Lighting: Abyssal Navy"
          : next === "daylight"
          ? "Lighting: Chartroom Daylight"
          : "Lighting: Bridge Night-Vision"
      );
      return next;
    });
  }, [notify]);

  const setThemeWithToast = useCallback(
    (mode: ThemeMode) => {
      setTheme(mode);
      notify(
        mode === "abyssal"
          ? "Lighting: Abyssal Navy"
          : mode === "daylight"
          ? "Lighting: Chartroom Daylight"
          : "Lighting: Bridge Night-Vision"
      );
    },
    [notify]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      signalAudio.setEnabled(next);
      notify(next ? "Tactile UI audio enabled" : "UI audio muted");
      return next;
    });
  }, [notify]);

  const copyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    signalAudio.playBootChime();
    setCopied(true);
    notify(`Copied ${PROFILE.email}`);
    setTimeout(() => setCopied(false), 2400);
  }, [notify]);

  const launchLab = useCallback((tab: LabTab) => {
    setLabTab(tab);
    document.querySelector("#lab")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {blackout && <div className="blackout-vignette" aria-hidden="true" />}

      <Navbar
        theme={theme}
        onCycleTheme={cycleTheme}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main>
        <HeroSection
          theme={theme}
          blackout={blackout}
          onJumpLab={() => launchLab("breakers")}
        />
        <SignalLab
          activeTab={labTab}
          onTabChange={setLabTab}
          blackout={blackout}
          onBlackoutChange={setBlackout}
          theme={theme}
          onSetTheme={setThemeWithToast}
          onOpenProject={setSelectedProject}
          onNotify={notify}
          onCopyEmail={copyEmail}
        />
        <WorksSection
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <CraftSection />
        <JourneySection />
        <OffDutySection />
        <ContactSection
          copied={copied}
          onCopyEmail={copyEmail}
          onNotify={notify}
        />
      </main>

      <CreativeFooter
        theme={theme}
        onSetTheme={setThemeWithToast}
        onOpenCommand={() => setCommandOpen(true)}
        onNotify={notify}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onSetTheme={setThemeWithToast}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onCopyEmail={copyEmail}
        onLaunchLab={launchLab}
      />

      <AnimatePresence>
        {blackout && (
          <motion.div
            className="blackout-banner"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <AlertTriangle size={14} color="#ff6b5b" />
            <span>AUX BATTERY 24V ACTIVE</span>
            <button
              type="button"
              className="blackout-restore-btn"
              onClick={() => {
                setBlackout(false);
                signalAudio.playBreaker(true);
                notify("Main generator online — 440V bus restored");
              }}
            >
              Restore Gen
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast-pill"
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            role="status"
            aria-live="polite"
          >
            <Check size={14} />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
