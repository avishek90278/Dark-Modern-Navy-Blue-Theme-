"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Minus,
  Plus,
  Send,
} from "lucide-react";
import {
  EXPERIENCE,
  OFF_DUTY,
  PORTRAIT_NOTES,
  PROFILE,
  PROJECTS,
  SKILLS,
  type AccentMood,
  type Project,
  type WorkFilter,
} from "@/data/portfolio";
import { SilkField } from "./SilkField";
import { MagneticButton } from "./MagneticButton";
import { ManifestoReveal } from "./ManifestoReveal";
import { VelocityMarquee } from "./VelocityMarquee";
import { CommandLauncher } from "./CommandLauncher";

const FILTERS: { id: WorkFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web & PWA" },
  { id: "ai", label: "AI" },
  { id: "mobile", label: "Mobile" },
];

const RING_R = 16;
const RING_C = 2 * Math.PI * RING_R;

export function PortfolioApp() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [bstTime, setBstTime] = useState("--:--");
  const [heroParallax, setHeroParallax] = useState(0);

  // Subtle interactive state
  const [mood, setMood] = useState<AccentMood>("ice");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [bengali, setBengali] = useState(false);
  const [noteIdx, setNoteIdx] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  // 3D portrait tilt & sheen
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 35 });

  // Works state
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [openProjectId, setOpenProjectId] = useState<string | null>(PROJECTS[0].id);
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const pointerTargetRef = useRef({ x: 0, y: 0, cx: 0, cy: 0 });
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const velocityRef = useRef(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sentNote, setSentNote] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Apply live accent mood to document root
  useEffect(() => {
    document.documentElement.setAttribute("data-mood", mood);
  }, [mood]);

  // Optional tiny mechanical click tick (default muted)
  const playTick = useCallback(() => {
    if (!soundOn || typeof window === "undefined") return;
    try {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      if (!audioCtxRef.current) audioCtxRef.current = new AC();
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(720, now);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.03);
      gain.gain.setValueAtTime(0.038, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // Ignore audio restrictions silently
    }
  }, [soundOn]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Initialize Lenis silky scrolling + feed scroll velocity to marquee
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", (e: { velocity?: number }) => {
      velocityRef.current = e.velocity ?? 0;
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      velocityRef.current *= 0.92;
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll progress + header + parallax
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docH = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrolled(y > 32);
      setScrollPct(Math.max(0, Math.min(100, (y / docH) * 100)));
      setHeroParallax(Math.min(100, y * 0.12));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Live BST clock
  useEffect(() => {
    const tick = () => {
      try {
        const fmt = new Intl.DateTimeFormat("en-GB", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        setBstTime(`${fmt.format(new Date())} BST`);
      } catch {
        setBstTime("UTC+6");
      }
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  // Spring-damped cursor spotlight + project floating preview
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerTargetRef.current.x = e.clientX;
      pointerTargetRef.current.y = e.clientY;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    const loop = () => {
      const pt = pointerTargetRef.current;
      pt.cx += (pt.x - pt.cx) * 0.11;
      pt.cy += (pt.y - pt.cy) * 0.11;
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${pt.cx + 24}px, ${pt.cy - 92}px, 0)`;
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty("--sx", `${pt.cx}px`);
        spotlightRef.current.style.setProperty("--sy", `${pt.cy}px`);
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const scrollToTarget = useCallback((selector: string) => {
    if (selector === "#home") {
      if (lenisRef.current) lenisRef.current.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisRef.current) lenisRef.current.scrollTo(target as HTMLElement, { offset: -20 });
    else target.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    playTick();
    scrollToTarget(selector);
  };

  const copyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    playTick();
    setCopied(true);
    showToast(`Copied ${PROFILE.email}`);
    setTimeout(() => setCopied(false), 2200);
  }, [playTick, showToast]);

  const handleSetMood = useCallback(
    (next: AccentMood) => {
      setMood(next);
      showToast(
        next === "ice"
          ? "Atmosphere: Midnight Ice"
          : next === "brass"
          ? "Atmosphere: Machined Brass"
          : "Atmosphere: Cinema Crimson"
      );
    },
    [showToast]
  );

  const handleSelectProject = useCallback(
    (p: Project) => {
      setFilter("all");
      setOpenProjectId(p.id);
      window.setTimeout(() => scrollToTarget(`#work-row-${p.id}`), 60);
    },
    [scrollToTarget]
  );

  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 10,
      ry: (nx - 0.5) * 11,
      mx: nx * 100,
      my: ny * 100,
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry — ${formState.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    window.open(
      `mailto:${PROFILE.email}?subject=${subject}&body=${body}`,
      "_blank",
      "noopener,noreferrer"
    );
    playTick();
    setSentNote(true);
    showToast("Draft opened in your mail app");
    setFormState({ name: "", email: "", message: "" });
  };

  const visibleProjects =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const dashOffset = RING_C * (1 - scrollPct / 100);

  return (
    <>
      {/* Ambient cursor spotlight following mouse smoothly */}
      <div ref={spotlightRef} className="cursor-spotlight" aria-hidden="true" />

      {/* Top Scroll Progress Hairline */}
      <div className="scroll-rail" aria-hidden="true">
        <div
          className="scroll-rail-fill"
          style={{ transform: `scaleX(${scrollPct / 100})` }}
        />
      </div>

      {/* Minimal Fixed Header */}
      <header className="site-header" data-scrolled={scrolled}>
        <div className="header-inner">
          <a
            href="#home"
            className="brand-name"
            onClick={(e) => handleAnchor(e, "#home")}
          >
            {PROFILE.name}
          </a>
          <nav className="header-nav" aria-label="Primary navigation">
            <a href="#work" onClick={(e) => handleAnchor(e, "#work")}>
              Work
            </a>
            <a href="#about" onClick={(e) => handleAnchor(e, "#about")}>
              About
            </a>
            <a href="#contact" onClick={(e) => handleAnchor(e, "#contact")}>
              Contact
            </a>
            <button
              id="header-cmd-btn"
              type="button"
              className="header-cmd-key"
              aria-label="Open command launcher"
              onClick={() => {
                playTick();
                setCmdOpen(true);
              }}
            >
              ⌘K
            </button>
          </nav>
        </div>
      </header>

      <main>
        {/* ─── Hero: Native-Retina WebGL Silk + 3D Tilt Smiling Portrait ─── */}
        <section id="home" className="hero">
          <SilkField mood={mood} />
          <div className="hero-fade" aria-hidden="true" />

          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow reveal-up" style={{ animationDelay: "0.05s" }}>
                {bengali
                  ? "নমস্কার · বাংলাদেশ নৌবাহিনী · EN-1"
                  : `${PROFILE.org} · EN-1`}
              </p>

              <h1 className="hero-title">
                <span className="line-clip">
                  <span className="reveal-line" style={{ animationDelay: "0.12s" }}>
                    Avishek
                  </span>
                </span>
                <span className="line-clip">
                  <span className="reveal-line" style={{ animationDelay: "0.22s" }}>
                    Sarkar
                  </span>
                </span>
              </h1>

              <p className="hero-sub reveal-up" style={{ animationDelay: "0.34s" }}>
                {bengali
                  ? "মেরিন ইলেকট্রিক্যাল টেকনোলজি ও ফুল-স্ট্যাক ওয়েব ইঞ্জিনিয়ারিং — পরিচ্ছন্ন ও দ্রুত ডিজিটাল প্রোডাক্ট।"
                  : "Marine electrical technology & full-stack web engineering — building calm, fast, resilient digital products."}
              </p>

              <div className="hero-actions reveal-up" style={{ animationDelay: "0.44s" }}>
                <MagneticButton
                  id="hero-work-btn"
                  href="#work"
                  className="btn-primary"
                  onClick={() => {
                    playTick();
                    scrollToTarget("#work");
                  }}
                >
                  <span>Selected Work</span>
                  <ArrowDown size={15} />
                </MagneticButton>
                <MagneticButton
                  id="hero-contact-btn"
                  href="#contact"
                  className="btn-outline"
                  onClick={() => {
                    playTick();
                    scrollToTarget("#contact");
                  }}
                >
                  <span>Get in touch</span>
                </MagneticButton>
              </div>
            </div>

            <div
              className="hero-portrait-wrap reveal-up"
              style={{
                animationDelay: "0.2s",
                transform: `translate3d(0, ${heroParallax}px, 0)`,
              }}
            >
              <div
                id="hero-portrait-card"
                role="button"
                tabIndex={0}
                className="hero-portrait-frame"
                aria-label="Portrait of Avishek Sarkar — click to cycle caption"
                onPointerMove={handlePortraitMove}
                onPointerLeave={() => setTilt({ rx: 0, ry: 0, mx: 50, my: 35 })}
                onClick={() => {
                  playTick();
                  setNoteIdx((i) => (i + 1) % PORTRAIT_NOTES.length);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setNoteIdx((i) => (i + 1) % PORTRAIT_NOTES.length);
                  }
                }}
                style={
                  {
                    "--mx": `${tilt.mx}%`,
                    "--my": `${tilt.my}%`,
                    transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  } as React.CSSProperties
                }
              >
                <img
                  src={PROFILE.portrait}
                  alt="Smiling portrait of Avishek Sarkar"
                  width={761}
                  height={944}
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="portrait-glint" aria-hidden="true" />
                <div className="portrait-edge" aria-hidden="true" />
                <span className="portrait-note">{PORTRAIT_NOTES[noteIdx]}</span>
              </div>
            </div>
          </div>

          <div className="shell hero-bottom">
            <span className="hero-meta">
              {PROFILE.location} · {bstTime}
            </span>
            <a
              href="#manifesto"
              className="hero-scroll-link"
              onClick={(e) => handleAnchor(e, "#manifesto")}
            >
              <span>Scroll</span>
              <ArrowDown size={13} />
            </a>
          </div>
        </section>

        {/* ─── Scroll-Linked Word-by-Word Manifesto Reveal ─── */}
        <section id="manifesto" className="section manifesto-section">
          <div className="shell">
            <ManifestoReveal text={PROFILE.motto} />
            <div className="metrics-row">
              {PROFILE.metrics.map((m) => (
                <div key={m.value} className="metric-item">
                  <div className="metric-val">{m.value}</div>
                  <div className="metric-lbl">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Selected Works: Filterable Editorial Index + Hover Preview ─── */}
        <section
          id="work"
          className="section"
          onPointerLeave={() => setHoveredProject(null)}
        >
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow">Selected Work</p>
                <h2 className="section-title">Built to last.</h2>
              </div>

              <div className="work-filters" role="tablist" aria-label="Filter projects">
                {FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={filter === f.id}
                    className="filter-tab"
                    data-active={filter === f.id}
                    onClick={() => {
                      playTick();
                      setFilter(f.id);
                      setHoveredProject(null);
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="works-list">
              {visibleProjects.map((project) => {
                const isOpen = openProjectId === project.id;
                return (
                  <article
                    key={project.id}
                    className="work-item"
                    data-open={isOpen}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") {
                        setHoveredProject(project);
                      }
                    }}
                    onPointerLeave={() => setHoveredProject(null)}
                  >
                    <button
                      id={`work-row-${project.id}`}
                      type="button"
                      className="work-trigger"
                      aria-expanded={isOpen}
                      onClick={() => {
                        playTick();
                        setOpenProjectId(isOpen ? null : project.id);
                      }}
                    >
                      <span className="work-idx">{project.index}</span>
                      <span className="work-name">{project.title}</span>
                      <span className="work-cat">{project.categoryLabel}</span>
                      <span className="work-status">{project.status}</span>
                      <span className="work-icon" aria-hidden="true">
                        {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                      </span>
                    </button>

                    <div className="work-expand" data-open={isOpen}>
                      <div className="work-expand-inner">
                        <div className="work-detail-grid">
                          <div className="work-detail-thumb">
                            <img
                              src={project.image}
                              alt={project.imageAlt}
                              width={960}
                              height={540}
                              decoding="async"
                            />
                          </div>
                          <div className="work-detail-copy">
                            <p className="work-summary">{project.summary}</p>
                            <p className="work-prose">{project.challenge}</p>
                            <p className="work-prose">{project.approach}</p>
                            <div className="work-detail-foot">
                              <span className="work-stack">
                                {project.stack.join(" · ")}
                              </span>
                              {project.url && (
                                <a
                                  href={project.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-link"
                                >
                                  <span>{project.linkLabel}</span>
                                  <ArrowUpRight size={14} />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Floating Spring-Damped Desktop Preview Card */}
          <div
            ref={previewRef}
            className="hover-preview"
            data-visible={Boolean(hoveredProject && openProjectId !== hoveredProject.id)}
            aria-hidden="true"
          >
            {hoveredProject && (
              <img src={hoveredProject.image} alt="" width={320} height={180} />
            )}
          </div>
        </section>

        {/* ─── Velocity-Reactive Quiet Discipline Ticker ─── */}
        <VelocityMarquee velocityRef={velocityRef} />

        {/* ─── About, Experience & Capabilities ─── */}
        <section id="about" className="section">
          <div className="shell">
            <p className="eyebrow">About</p>
            <h2 className="section-title about-heading">
              Military discipline.<br />
              <span className="serif-italic">Engineering curiosity.</span>
            </h2>

            <div className="bio-grid">
              {PROFILE.bio.map((p) => (
                <p key={p} className="bio-copy">
                  {p}
                </p>
              ))}
            </div>

            <div className="exp-ledger">
              {EXPERIENCE.map((row) => (
                <div key={row.title} className="exp-row">
                  <span className="exp-period">{row.period}</span>
                  <div>
                    <div className="exp-title">{row.title}</div>
                    <p className="exp-detail">{row.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="skills-grid">
              {SKILLS.map((s) => (
                <div key={s.group} className="skill-block">
                  <div className="skill-group">{s.group}</div>
                  <p className="skill-items">{s.items}</p>
                </div>
              ))}
            </div>

            <p className="off-duty-note">
              <strong>Off duty:</strong> {OFF_DUTY}
            </p>
          </div>
        </section>

        {/* ─── Practical Contact ─── */}
        <section id="contact" className="section contact-section">
          <div className="shell contact-grid">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="contact-title">
                Let&apos;s build<br />
                something real.
              </h2>
              <p className="contact-copy">
                Available for modern web builds, PWAs, WordPress &amp; AI
                workflows, or engineering conversations from {PROFILE.location}.
              </p>

              <button
                id="copy-email-btn"
                type="button"
                className="email-pill"
                onClick={copyEmail}
              >
                <span>{PROFILE.email}</span>
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>

              <div className="contact-links">
                {PROFILE.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>

            <form className="contact-form" onSubmit={handleFormSubmit}>
              <div className="input-row">
                <label className="field-label" htmlFor="c-name">
                  Name
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                />
              </div>

              <div className="input-row">
                <label className="field-label" htmlFor="c-email">
                  Email
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  placeholder="you@domain.com"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                />
              </div>

              <div className="input-row">
                <label className="field-label" htmlFor="c-msg">
                  Message
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  required
                  placeholder="Tell me about your project or idea..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                />
              </div>

              <div className="form-foot">
                <MagneticButton
                  id="contact-submit-btn"
                  type="submit"
                  className="btn-primary"
                >
                  <span>Send Message</span>
                  <Send size={14} />
                </MagneticButton>
                <span className="form-hint">
                  {sentNote
                    ? "Opened in your email client."
                    : "Opens a ready-to-send email draft."}
                </span>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.shortName})
          </span>

          <div className="footer-mood-dots" aria-label="Switch atmosphere mood">
            {(["ice", "brass", "crimson"] as AccentMood[]).map((m) => (
              <button
                key={m}
                id={`mood-dot-${m}`}
                type="button"
                className="mood-dot"
                data-mood={m}
                data-active={mood === m}
                aria-label={`Switch atmosphere to ${m}`}
                title={`Atmosphere: ${m}`}
                onClick={() => {
                  playTick();
                  handleSetMood(m);
                }}
              />
            ))}
            <button
              type="button"
              className="footer-lang-btn"
              onClick={() => {
                playTick();
                setBengali((b) => !b);
                showToast(!bengali ? "Greeting: বাংলা" : "Greeting: English");
              }}
            >
              {bengali ? "EN" : "বাংলা"}
            </button>
          </div>

          <a
            href="#home"
            className="text-link"
            onClick={(e) => handleAnchor(e, "#home")}
          >
            <span>{Math.round(scrollPct)}% · {bstTime}</span>
            <ArrowUp size={13} />
          </a>
        </div>
      </footer>

      {/* Floating Circular Scroll-Progress Ring */}
      <button
        id="scroll-ring-btn"
        type="button"
        className="scroll-ring-btn"
        data-visible={scrolled}
        aria-label="Scroll back to top"
        onClick={() => {
          playTick();
          scrollToTarget("#home");
        }}
      >
        <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
          <circle
            cx="20"
            cy="20"
            r={RING_R}
            fill="none"
            stroke="rgba(244,245,247,0.14)"
            strokeWidth="2"
          />
          <circle
            cx="20"
            cy="20"
            r={RING_R}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={RING_C}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 20 20)"
          />
        </svg>
        <ArrowUp size={14} className="scroll-ring-arrow" />
      </button>

      {/* Hidden Cmd+K Command Launcher */}
      <CommandLauncher
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        mood={mood}
        onSetMood={handleSetMood}
        soundOn={soundOn}
        onToggleSound={() => {
          setSoundOn((s) => {
            showToast(!s ? "Subtle UI ticks enabled" : "UI ticks muted");
            return !s;
          });
        }}
        bengali={bengali}
        onToggleLang={() => {
          setBengali((b) => !b);
          showToast(!bengali ? "Greeting: বাংলা" : "Greeting: English");
        }}
        onNavigate={scrollToTarget}
        onSelectProject={handleSelectProject}
        onCopyEmail={copyEmail}
        onTick={playTick}
      />

      {toast && (
        <div className="toast-mini" role="status" aria-live="polite">
          <Check size={13} />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
