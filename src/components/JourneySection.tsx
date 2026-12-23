"use client";

import { motion } from "framer-motion";
import { EDUCATION, TIMELINE, VISION } from "@/data/portfolio";

export function JourneySection() {
  return (
    <section id="journey" className="section-band">
      <div className="shell">
        <div className="section-head">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-num">04</span>
              <span>Experience & Horizon</span>
            </div>
            <h2 className="section-heading">
              Journey & <span className="serif-italic">Trajectory</span>
            </h2>
          </div>
          <p className="section-lead">
            Serving in the Bangladesh Navy since 2019, pursuing a Marine Electrical
            Technology diploma at NIT, and shipping web &amp; AI builds through
            DevsAround and open source.
          </p>
        </div>

        <div className="timeline-list">
          {TIMELINE.map((entry, idx) => (
            <motion.article
              key={entry.id}
              className="timeline-row"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.32, delay: idx * 0.04 }}
            >
              <div className="timeline-side">
                <span className="timeline-tag">{entry.tag}</span>
                <span className="timeline-period">{entry.period}</span>
                <span className="timeline-period" style={{ fontSize: "0.74rem", opacity: 0.72 }}>
                  {entry.location}
                </span>
              </div>
              <div className="timeline-main">
                <h3>{entry.role}</h3>
                <div className="timeline-org">{entry.org}</div>
                <p style={{ color: "var(--ink-secondary)", maxWidth: "62ch" }}>
                  {entry.summary}
                </p>
                <ul className="timeline-bullets">
                  {entry.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="edu-grid">
          {EDUCATION.map((ed) => (
            <div key={ed.title} className="edu-card">
              <span className="edu-metric">{ed.metric}</span>
              <h4>{ed.title}</h4>
              <p style={{ color: "var(--ink-muted)", fontSize: "0.78rem", fontFamily: "var(--font-mono), monospace" }}>
                {ed.credential}
              </p>
              <p>{ed.detail}</p>
            </div>
          ))}
        </div>

        <div className="vision-strip">
          {VISION.map((v) => (
            <div key={v.code} className="vision-cell">
              <span className="vision-code">{v.code} // HORIZON</span>
              <h4>{v.title}</h4>
              <p>{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
