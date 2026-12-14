import Link from "next/link";

import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { HeroWorkPreview } from "@/components/hero-work-preview";
import { ProjectShowcase } from "@/components/project-showcase";
import { heroStats, jarvisTeaser, profile, skillGroups } from "@/lib/portfolio-data";

export default function Home() {
  return (
    <main>
      <section className="hero-shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow">{profile.eyebrow}</p>
          <h1>{profile.name}</h1>
          <h2>{profile.headline}</h2>
          <p>{profile.summary}</p>
          <div className="hero-actions">
            <Link href="#projects" className="btn-primary">
              View Projects
            </Link>
            <Link href={profile.resume} className="btn-secondary" target="_blank">
              Download Resume
            </Link>
            <Link href={profile.github} className="btn-ghost" target="_blank" rel="noopener noreferrer">
              GitHub
            </Link>
          </div>
          <div className="hero-stat-grid" aria-label="Portfolio highlights">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <HeroWorkPreview />
      </section>

      <section className="section-shell profile-band" id="about">
        <div className="section-kicker">Profile snapshot</div>
        <div className="profile-grid">
          <div>
            <h2>AI/ML engineer focused on measured outcomes</h2>
            <p>
              I work across NLP, predictive modeling, computer vision, and analytics dashboards. My strongest projects combine clear problem framing, reproducible modeling, explainability, and UI that helps people understand the output.
            </p>
          </div>
          <div className="profile-facts">
            <div>
              <span>Education</span>
              <strong>{profile.education}</strong>
              <small>CGPA {profile.cgpa}</small>
            </div>
            <div>
              <span>Current focus</span>
              <strong>Deployment-ready ML workflows</strong>
              <small>NLP, forecasting, explainability, and visual analytics</small>
            </div>
          </div>
        </div>
      </section>

      <ExperienceSection />

      <ProjectShowcase />

      <section className="section-shell build-now" id="building">
        <div className="section-kicker">What I am building now</div>
        <div className="build-now-card">
          <div>
            <span>{jarvisTeaser.status}</span>
            <h2>{jarvisTeaser.title}</h2>
            <p>{jarvisTeaser.summary}</p>
          </div>
          <div className="chip-row">
            {jarvisTeaser.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell" id="skills">
        <div className="section-kicker">Technical stack</div>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="chip-row">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell education-section" id="education">
        <div className="section-kicker">Education</div>
        <div className="education-card">
          <div>
            <h2>B.Tech CSE AI & ML</h2>
            <p>VIT Bhopal University, 2022-2026</p>
          </div>
          <div>
            <strong>{profile.cgpa}</strong>
            <span>CGPA</span>
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
