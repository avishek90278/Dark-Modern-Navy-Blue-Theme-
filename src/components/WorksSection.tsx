"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, Globe, X } from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { signalAudio } from "@/lib/sound";

interface WorksSectionProps {
  selectedProject: ProjectItem | null;
  onSelectProject: (p: ProjectItem | null) => void;
}

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Builds" },
  { id: "web", label: "Web & PWA" },
  { id: "ai", label: "AI / Automation" },
  { id: "mobile", label: "Mobile / Kotlin" },
];

export function WorksSection({
  selectedProject,
  onSelectProject,
}: WorksSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const visible =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSelectProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject, onSelectProject]);

  return (
    <section id="works" className="section-band">
      <div className="shell">
        <div className="section-head">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-num">02</span>
              <span>Selected Works</span>
            </div>
            <h2 className="section-heading">
              Crafted <span className="serif-italic">Builds</span>
            </h2>
          </div>
          <p className="section-lead">
            Peer-to-peer PWAs, AI SEO tools powered by Groq &amp; You.com, WordPress
            and e-commerce sites, and native Kotlin games. Click any card for the full
            brief and live links.
          </p>
        </div>

        <div className="filter-row" role="tablist" aria-label="Filter projects">
          {CATEGORIES.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                className="filter-btn"
                data-active={active}
                onClick={() => {
                  signalAudio.playClick(620);
                  setFilter(cat.id);
                }}
              >
                {active && (
                  <motion.span
                    layoutId="worksFilterPill"
                    className="filter-pill-bg"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="works-grid">
          {visible.map((project, idx) => (
            <motion.button
              key={project.id}
              id={`project-card-${project.id}`}
              type="button"
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="work-card"
              onClick={() => {
                signalAudio.playClick(690);
                onSelectProject(project);
              }}
            >
              <div className="work-media">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={960}
                  height={540}
                  decoding="async"
                />
                <span className="work-index">{project.index}</span>
              </div>

              <div className="work-body">
                <div className="work-top">
                  <h3 className="work-title">{project.title}</h3>
                  <span className="work-status" data-tone={project.statusTone}>
                    {project.status}
                  </span>
                </div>
                <p className="work-desc">{project.summary}</p>
                <div className="work-footer">
                  <div className="work-tags">
                    {project.stack.slice(0, 3).map((t) => (
                      <span key={t} className="meta-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight size={17} opacity={0.65} />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Case Study Slide-Over Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSelectProject(null)}
          >
            <motion.aside
              className="drawer-sheet"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} case study`}
            >
              <div className="drawer-media">
                <img src={selectedProject.image} alt={selectedProject.imageAlt} />
                <button
                  type="button"
                  className="drawer-close-btn"
                  onClick={() => onSelectProject(null)}
                  aria-label="Close case study"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="drawer-content">
                <div>
                  <div className="eyebrow" style={{ marginBottom: 8 }}>
                    <span className="eyebrow-num">{selectedProject.index}</span>
                    <span>{selectedProject.categoryLabel}</span>
                  </div>
                  <h3 className="section-heading" style={{ fontSize: "2.2rem" }}>
                    {selectedProject.title}
                  </h3>
                  <p style={{ color: "var(--ink-secondary)", marginTop: 6 }}>
                    {selectedProject.subtitle}
                  </p>
                </div>

                {(selectedProject.liveUrl || selectedProject.repoUrl) && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-solid"
                        style={{ padding: "10px 18px", fontSize: "0.85rem" }}
                      >
                        <Globe size={15} />
                        <span>Visit Live Site</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    {selectedProject.repoUrl && (
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost"
                        style={{ padding: "10px 18px", fontSize: "0.85rem" }}
                      >
                        <Github size={15} />
                        <span>Source on GitHub</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                )}

                <div className="drawer-meta-grid">
                  <div>
                    <div className="drawer-section-label">Role</div>
                    <div style={{ fontSize: "0.88rem" }}>{selectedProject.role}</div>
                  </div>
                  <div>
                    <div className="drawer-section-label">Status</div>
                    <div style={{ fontSize: "0.88rem" }}>{selectedProject.status}</div>
                  </div>
                  <div>
                    <div className="drawer-section-label">Track</div>
                    <div style={{ fontSize: "0.88rem" }}>{selectedProject.year}</div>
                  </div>
                </div>

                <div>
                  <div className="drawer-section-label">Challenge</div>
                  <p style={{ color: "var(--ink-secondary)", fontSize: "0.95rem" }}>
                    {selectedProject.problem}
                  </p>
                </div>

                <div>
                  <div className="drawer-section-label">Engineering Approach</div>
                  <p style={{ color: "var(--ink-secondary)", fontSize: "0.95rem" }}>
                    {selectedProject.approach}
                  </p>
                </div>

                <div>
                  <div className="drawer-section-label">Key Highlights</div>
                  <ul className="drawer-list">
                    {selectedProject.impact.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="drawer-section-label">Technology Stack</div>
                  <div className="work-tags">
                    {selectedProject.stack.map((s) => (
                      <span key={s} className="meta-tag">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
