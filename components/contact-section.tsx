"use client";

import { useState } from "react";

import { profile } from "@/lib/portfolio-data";

const contactItems = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Phone", value: profile.phoneDisplay, href: profile.phoneHref },
  { label: "LinkedIn", value: "linkedin.com/in/revron23", href: profile.linkedin },
  { label: "GitHub", value: "github.com/revron23", href: profile.github },
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="section-shell contact-section" id="contact">
      <div className="contact-copy">
        <div className="section-kicker">Let&apos;s connect</div>
        <h2>Open to AI/ML engineering, machine learning, data science, and applied AI opportunities.</h2>
        <p>For recruiter outreach, project discussion, or role conversations, these are the fastest ways to reach me.</p>
      </div>

      <div className="contact-panel">
        <div className="contact-list">
          {contactItems.map((item) => {
            const external = item.href.startsWith("http");
            return (
              <a key={item.label} href={item.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </a>
            );
          })}
        </div>
        <div className="hero-actions contact-actions">
          <a href={`mailto:${profile.email}`} className="btn-primary">
            Email Me
          </a>
          <button type="button" className="btn-secondary" onClick={copyEmail} aria-live="polite">
            {copied ? "Copied" : "Copy Email"}
          </button>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            GitHub
          </a>
          <a href={profile.resume} target="_blank" className="btn-ghost">
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}

