"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CAPABILITIES,
  PROFILE,
  type DisciplineLens,
} from "@/data/portfolio";
import { signalAudio } from "@/lib/sound";

const LENSES: { id: DisciplineLens; label: string }[] = [
  { id: "all", label: "All Capabilities" },
  { id: "marine", label: "Marine Electrical" },
  { id: "web", label: "Web & Cloud" },
  { id: "cms", label: "CMS & E-Com" },
  { id: "mobile", label: "Mobile & AI" },
];

export function CraftSection() {
  const [lens, setLens] = useState<DisciplineLens>("all");
  const filtered =
    lens === "all"
      ? CAPABILITIES
      : CAPABILITIES.filter((c) => c.discipline === lens);

  return (
    <section id="craft" className="section-band">
      <div className="shell">
        <div className="section-head">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-num">03</span>
              <span>About &amp; Capabilities</span>
            </div>
            <h2 className="section-heading">
              Three Pillars, <span className="serif-italic">One Discipline</span>
            </h2>
          </div>
          <p className="section-lead">
            Naval operational discipline sharpens everything I study and ship — from
            marine electrical fundamentals at NIT to modern full-stack software.
          </p>
        </div>

        <div className="about-editorial">
          <div className="about-copy">
            {PROFILE.bioParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div className="about-pillars">
            <div className="pillar-row">
              <span className="pillar-num">01</span>
              <div>
                <h3>Military Professional</h3>
                <p>Bangladesh Navy EN-1 (Batch 2019/B) — operational readiness, NBCD &amp; fire fighting.</p>
              </div>
            </div>
            <div className="pillar-row">
              <span className="pillar-num">02</span>
              <div>
                <h3>Marine Electrical Technology</h3>
                <p>Diploma scholar at NIT — shipboard power systems, machinery &amp; maintenance.</p>
              </div>
            </div>
            <div className="pillar-row">
              <span className="pillar-num">03</span>
              <div>
                <h3>Software &amp; AI</h3>
                <p>Next.js, PWAs, WordPress, Supabase, Kotlin games &amp; Groq/You.com AI APIs.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="filter-row" role="tablist" aria-label="Filter capabilities">
          {LENSES.map((item) => {
            const active = lens === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                className="filter-btn"
                data-active={active}
                onClick={() => {
                  signalAudio.playClick(600);
                  setLens(item.id);
                }}
              >
                {active && (
                  <motion.span
                    layoutId="craftLensPill"
                    className="filter-pill-bg"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="capabilities-grid">
          {filtered.map((cap) => {
            const filledTicks = Math.round((cap.level / 100) * 12);
            return (
              <motion.div
                key={cap.name}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className="cap-card"
              >
                <div className="cap-head">
                  <span className="cap-name">{cap.name}</span>
                  <span className="cap-unit">{cap.unit}</span>
                </div>
                <p className="cap-detail">{cap.detail}</p>
                <div className="cap-meter" aria-label={`${cap.name} proficiency ${cap.level}%`}>
                  <div className="cap-ticks">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <span
                        key={i}
                        className="cap-tick"
                        data-filled={i < filledTicks}
                      />
                    ))}
                  </div>
                  <span className="cap-pct">{cap.level}%</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
