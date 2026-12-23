"use client";

import { useState } from "react";
import { signalAudio } from "@/lib/sound";

export function OffDutySection() {
  const [bengali, setBengali] = useState(false);

  return (
    <section className="section-band">
      <div className="shell">
        <div className="section-head" style={{ marginBottom: 36 }}>
          <div>
            <div className="eyebrow">
              <span className="eyebrow-num">05</span>
              <span>Off-Duty Signal Deck</span>
            </div>
            <h2 className="section-heading">
              Beyond the <span className="serif-italic">Watch</span>
            </h2>
          </div>
          <p className="section-lead">
            Lossless sound systems, open-road rides, competitive gaming, 4K cinema,
            and creative storytelling — what keeps life balanced off duty.
          </p>
        </div>

        <div className="offduty-grid">
          <div className="offduty-card">
            <span className="offduty-kicker">Audio · DIY</span>
            <h3>Hi-Fi &amp; Lossless</h3>
            <p>
              Tinkering with DIY Hi-Fi audio builds, clean signal chains, and lossless
              listening setups for studio-grade clarity.
            </p>
            <svg
              viewBox="0 0 180 42"
              width="100%"
              height="42"
              aria-hidden="true"
              style={{ marginTop: "auto" }}
            >
              {[8, 18, 28, 38, 48, 58, 68, 78, 88, 98, 108, 118, 128, 138, 148, 158, 168].map(
                (x, i) => {
                  const h = 8 + Math.abs(Math.sin(i * 0.72)) * 28;
                  return (
                    <rect
                      key={x}
                      x={x}
                      y={21 - h / 2}
                      width="4"
                      height={h}
                      rx="2"
                      fill={i % 4 === 0 ? "var(--brass)" : "var(--accent)"}
                      opacity={0.75}
                    />
                  );
                }
              )}
            </svg>
          </div>

          <div className="offduty-card">
            <span className="offduty-kicker">Sports · Play</span>
            <h3>PUBG &amp; Badminton</h3>
            <p>
              Competitive PUBG Mobile player and regular badminton enthusiast — sharp
              reflexes on both screen and court.
            </p>
            <div
              style={{
                marginTop: "auto",
                display: "flex",
                gap: 8,
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.7rem",
                color: "var(--brass)",
              }}
            >
              <span>COMPETITIVE</span>
              <span>·</span>
              <span>ON COURT</span>
            </div>
          </div>

          <div className="offduty-card">
            <span className="offduty-kicker">Road · Screen</span>
            <h3>Touring &amp; 4K HDR</h3>
            <p>
              Motorcycle touring and travel across Bangladesh, paired with 4K HDR
              cinema, MCU lore, and FunnyGoatz content creation.
            </p>
            <span
              style={{
                marginTop: "auto",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.7rem",
                color: "var(--ink-muted)",
              }}
            >
              4K HDR · FUNNYGOATZ
            </span>
          </div>

          <div className="offduty-card">
            <span className="offduty-kicker">Languages · BD / EN</span>
            <div className="lang-greeting">
              {bengali ? "নমস্কার, স্বাগতম!" : "Hello, welcome."}
            </div>
            <p>
              {bengali
                ? "শ্রীপুর, মাগুরা — বাংলা ও ইংরেজি।"
                : "From Sreepur, Magura — fluent in Bengali and English."}
            </p>
            <button
              type="button"
              className="lang-toggle-btn"
              onClick={() => {
                setBengali((b) => !b);
                signalAudio.playClick(680);
              }}
            >
              Switch to {bengali ? "English" : "বাংলা"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
