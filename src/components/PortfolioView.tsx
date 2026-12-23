"use client";

import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Plus, Minus } from "lucide-react";
import {
  LEDGER,
  OFF_DUTY_LINE,
  PROFILE,
  PROJECTS,
  STACK_LINE,
} from "@/data/portfolio";
import { ScrollCinema } from "./ScrollCinema";

export function PortfolioView() {
  const [scrolled, setScrolled] = useState(false);
  const [openProject, setOpenProject] = useState<string | null>(PROJECTS[0].id);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.4);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      <header className="minimal-nav" data-scrolled={scrolled}>
        <a href="#home" className="nav-wordmark">
          {PROFILE.name}
        </a>
        <nav className="nav-items" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <ScrollCinema />

        {/* Selected Works — calm single-column expandable editorial index */}
        <section id="work" className="editorial-section">
          <div className="container">
            <div className="section-label">Selected Works</div>
            <h2 className="section-display">Things I&apos;ve built.</h2>

            <div className="works-index">
              {PROJECTS.map((project) => {
                const isOpen = openProject === project.id;
                return (
                  <article
                    key={project.id}
                    className="work-row"
                    data-open={isOpen}
                  >
                    <button
                      id={`work-toggle-${project.id}`}
                      type="button"
                      className="work-row-trigger"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenProject(isOpen ? null : project.id)
                      }
                    >
                      <span className="work-num">{project.index}</span>
                      <span className="work-row-title">{project.title}</span>
                      <span className="work-row-cat">{project.category}</span>
                      <span className="work-row-status">{project.status}</span>
                      <span className="work-row-icon" aria-hidden="true">
                        {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="work-row-panel">
                        <div className="work-panel-body">
                          <p className="work-panel-summary">{project.summary}</p>
                          <p className="work-panel-details">{project.details}</p>
                          <div className="work-panel-meta">
                            <span className="work-panel-stack">
                              {project.stack.join(" · ")}
                            </span>
                            {project.url && (
                              <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-link"
                              >
                                <span>{project.linkLabel ?? "Open"}</span>
                                <ArrowUpRight size={14} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* About & Trajectory */}
        <section id="about" className="editorial-section">
          <div className="container">
            <div className="section-label">About</div>
            <blockquote className="motto-quote">
              “{PROFILE.motto}”
            </blockquote>

            <div className="about-grid">
              {PROFILE.bio.map((paragraph) => (
                <p key={paragraph} className="about-para">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="ledger">
              {LEDGER.map((row) => (
                <div key={row.title} className="ledger-row">
                  <span className="ledger-period">{row.period}</span>
                  <div>
                    <div className="ledger-title">{row.title}</div>
                    <div className="ledger-meta">{row.meta}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="quiet-lists">
              <div>
                <div className="section-label">Stack</div>
                <p className="quiet-copy">{STACK_LINE}</p>
              </div>
              <div>
                <div className="section-label">Off Duty</div>
                <p className="quiet-copy">{OFF_DUTY_LINE}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="editorial-section contact-section">
          <div className="container">
            <div className="section-label">Contact</div>
            <h2 className="contact-display">Let&apos;s talk.</h2>
            <p className="contact-sub">
              Open for modern web builds, PWAs, WordPress &amp; AI integrations,
              or engineering conversations from {PROFILE.location}.
            </p>

            <div className="contact-actions">
              <button
                id="copy-email-btn"
                type="button"
                className="email-action"
                onClick={copyEmail}
              >
                <span>{PROFILE.email}</span>
                {copied ? <Check size={17} /> : <Copy size={17} />}
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-link email-open-link"
              >
                <span>Open Mail</span>
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="social-links-row">
              {PROFILE.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="quiet-footer">
        <div className="container footer-inner">
          <span>© 2027 {PROFILE.name} ({PROFILE.shortName})</span>
          <a href="#home" className="back-top-link">
            <span>Back to top</span>
            <ArrowUp size={14} />
          </a>
        </div>
      </footer>
    </>
  );
}
