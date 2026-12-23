"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles, Terminal } from "lucide-react";
import { HERO_PILLARS, PROFILE, type ThemeMode } from "@/data/portfolio";
import { OceanCanvas } from "./OceanCanvas";
import { signalAudio } from "@/lib/sound";

interface HeroSectionProps {
  theme: ThemeMode;
  blackout: boolean;
  onJumpLab: () => void;
}

export function HeroSection({ theme, blackout, onJumpLab }: HeroSectionProps) {
  const [dhakaTime, setDhakaTime] = useState("--:--:--");
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 35 });

  useEffect(() => {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat("en-GB", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });
        setDhakaTime(`${fmt.format(new Date())} BST`);
      } catch {
        setDhakaTime("UTC+6");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  // Gentle auto-cycle across the 3 core pillars until user interacts
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % HERO_PILLARS.length);
    }, 5200);
    return () => clearInterval(id);
  }, [paused]);

  const active = HERO_PILLARS[activeIdx];

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 8,
      ry: (nx - 0.5) * 10,
      mx: nx * 100,
      my: ny * 100,
    });
  };

  const handleStageLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 35 });
  };

  return (
    <section id="home" className="hero-section">
      <OceanCanvas theme={theme} blackout={blackout} />
      <div className="hero-scrim" aria-hidden="true" />

      <div className="shell hero-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-meta-line">
            <span>{PROFILE.org}</span>
            <span className="hero-meta-sep" aria-hidden="true" />
            <span>EN-1 · Batch {PROFILE.batch}</span>
            <span className="hero-meta-sep" aria-hidden="true" />
            <span>{PROFILE.coordinates}</span>
          </div>

          <h1 className="hero-title">
            Avishek
            <br />
            Sarkar
          </h1>

          <p className="hero-role">
            Combining military discipline, marine electrical craft, and digital{" "}
            <span>innovation.</span>
          </p>

          <p className="hero-desc">
            Serving in the Bangladesh Navy since 2019 while pursuing a Diploma in
            Marine Electrical Technology at NIT and shipping modern web apps, PWAs,
            AI SEO tools, and Kotlin games. Click the ocean surface to ripple the chart.
          </p>

          <div className="hero-actions">
            <a
              id="hero-explore-works"
              href="#works"
              className="btn-solid"
              onClick={() => signalAudio.playClick(620)}
            >
              <span>Selected Works</span>
              <ArrowDownRight size={16} />
            </a>
            <button
              id="hero-enter-lab"
              type="button"
              className="btn-ghost"
              onClick={() => {
                signalAudio.playSonarPing();
                onJumpLab();
              }}
            >
              <Sparkles size={15} />
              <span>Play in Signal Lab</span>
            </button>
            <a
              id="hero-contact-link"
              href="#contact"
              className="btn-ghost"
              onClick={() => signalAudio.playClick(540)}
            >
              <Terminal size={15} />
              <span>Dispatch</span>
            </a>
          </div>
        </motion.div>

        {/* Interactive 3-Pillar Naval × Digital Monolith */}
        <motion.div
          className="monolith-stage"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => {
            setPaused(false);
            handleStageLeave();
          }}
        >
          <div
            className="monolith-card"
            onPointerMove={handleStageMove}
            style={
              {
                "--mx": `${tilt.mx}%`,
                "--my": `${tilt.my}%`,
                transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              } as React.CSSProperties
            }
          >
            <div className="monolith-media">
              {HERO_PILLARS.map((pillar, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <motion.img
                    key={pillar.id}
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    width={720}
                    height={960}
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : "low"}
                    decoding="async"
                    className="monolith-layer-img"
                    aria-hidden={!isCurrent}
                    initial={false}
                    animate={{
                      opacity: isCurrent ? 1 : 0,
                      scale: isCurrent ? 1 : 1.045,
                    }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                );
              })}
              <div className="monolith-vignette" aria-hidden="true" />
              <div className="portrait-sheen" aria-hidden="true" />

              <div className="monolith-top-row">
                <span className="monolith-index">
                  {active.index} / 03
                </span>
                <span className="monolith-badge">{active.badge}</span>
              </div>

              <div className="monolith-caption">
                <div className="monolith-caption-title">{active.title}</div>
                <p className="monolith-caption-desc">{active.description}</p>
                <div className="monolith-specs">
                  {active.specs.map((spec) => (
                    <span key={spec} className="monolith-spec-chip">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            className="pillar-switcher"
            role="tablist"
            aria-label="Inspect core disciplines"
          >
            {HERO_PILLARS.map((pillar, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={pillar.id}
                  id={`hero-pillar-${pillar.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className="pillar-tab-btn"
                  data-active={isSelected}
                  onClick={() => {
                    setPaused(true);
                    setActiveIdx(idx);
                    signalAudio.playClick(580 + idx * 70);
                  }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="heroPillarActive"
                      className="pillar-tab-bg"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="pillar-tab-text">
                    <span className="pillar-tab-num">{pillar.index}</span>
                    {pillar.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      <div className="shell hero-telemetry-strip">
        <div className="telemetry-group">
          <span>
            LOCAL TIME<strong className="telemetry-value">{dhakaTime}</strong>
          </span>
          <span>
            STATION<strong className="telemetry-value">{PROFILE.shortLocation}</strong>
          </span>
          <span>
            MODE
            <strong className="telemetry-value" style={{ textTransform: "uppercase" }}>
              {blackout ? "AUX BATTERY" : theme}
            </strong>
          </span>
        </div>
        <span>Press ⌘K anywhere to steer · Scroll to explore</span>
      </div>
    </section>
  );
}
