"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { signalAudio } from "@/lib/sound";

interface ContactSectionProps {
  copied: boolean;
  onCopyEmail: () => void;
  onNotify: (msg: string) => void;
}

export function ContactSection({
  copied,
  onCopyEmail,
  onNotify,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.open(
      `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`,
      "_blank",
      "noopener,noreferrer"
    );

    signalAudio.playBootChime();
    setSubmitted(true);
    onNotify("Draft opened in your mail client — ready to send!");
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <section id="contact" className="section-band">
      <div className="shell">
        <div className="contact-grid">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-num">06</span>
              <span>Signal Dispatch</span>
            </div>
            <h2 className="section-heading">
              Let’s Build <span className="serif-italic">Something Useful</span>
            </h2>
            <p
              style={{
                color: "var(--ink-secondary)",
                marginTop: 20,
                maxWidth: "46ch",
                fontSize: "1.02rem",
              }}
            >
              Based in {PROFILE.location}. Open to discussing Next.js builds, PWAs,
              WordPress &amp; AI integrations, marine electrical engineering, or
              collaborating on new technical ideas.
            </p>

            <button
              id="contact-copy-email"
              type="button"
              className="email-copy-card"
              onClick={onCopyEmail}
            >
              <span className="email-copy-address">{PROFILE.email}</span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.72rem",
                  color: copied ? "var(--signal-ok)" : "var(--ink-muted)",
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "COPIED" : "COPY"}
              </span>
            </button>

            <div className="social-row">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                  onClick={() => signalAudio.playClick(580)}
                >
                  <span>{s.label}</span>
                  <ArrowUpRight size={14} opacity={0.6} />
                </a>
              ))}
            </div>
          </div>

          <form className="dispatch-form" onSubmit={handleSubmit}>
            <div className="field-row">
              <div className="field-group">
                <label htmlFor="dispatch-name">Your Name</label>
                <input
                  id="dispatch-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                />
              </div>
              <div className="field-group">
                <label htmlFor="dispatch-email">Email</label>
                <input
                  id="dispatch-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                />
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="dispatch-subject">Subject</label>
              <input
                id="dispatch-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Web project / AI tool / Engineering chat"
              />
            </div>

            <div className="field-group">
              <label htmlFor="dispatch-message">Message</label>
              <textarea
                id="dispatch-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me what you're building..."
              />
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                marginTop: 4,
              }}
            >
              <button id="dispatch-submit" type="submit" className="btn-solid">
                <span>Compose Dispatch</span>
                <Send size={15} />
              </button>
              <span className="field-note">
                {submitted
                  ? "Draft ready in your email app."
                  : "Opens your default email client securely."}
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
