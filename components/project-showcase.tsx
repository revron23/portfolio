import Image from "next/image";
import Link from "next/link";

import { projects, resumeScreening } from "@/lib/portfolio-data";
import { ProjectImage, VideoPreview } from "@/components/project-media";

function ProjectLinks({ links }: { links: (typeof projects)[number]["links"] }) {
  return (
    <div className="project-actions">
      {links.map((link) => {
        const external = link.kind === "external";
        return (
          <Link
            key={link.href}
            href={link.href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className={link.label === "Case Study" ? "btn-primary" : "btn-secondary"}
            aria-label={`${link.label}: ${external ? "opens external site" : "open project page"}`}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}

export function ProjectShowcase() {
  return (
    <section className="section-shell" id="projects" aria-labelledby="projects-heading">
      <div className="section-kicker">Selected work</div>
      <div className="section-heading-row">
        <div>
          <h2 id="projects-heading">Selected AI systems with measurable impact</h2>
          <p>
            Real screenshots, dashboards, research visuals, and reports from the ML systems I have built or analyzed.
          </p>
        </div>
        <Link href="/projects/churn-risk-scoring" className="text-link">
          Start with the strongest case study
        </Link>
      </div>

      <div className="featured-project-grid">
        {projects.slice(0, 2).map((project) => (
          <article className="case-card case-card-large" key={project.slug}>
            <div className="case-copy">
              <div className="case-meta">
                <span>{project.category}</span>
                <span>{project.status}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="metric-strip">
                <strong>{project.primaryMetric.value}</strong>
                <span>{project.primaryMetric.label}</span>
              </div>
              <div className="workflow-row" aria-label={`${project.title} workflow`}>
                {project.workflow.map((step) => (
                  <span key={step}>{step}</span>
                ))}
              </div>
              <div className="chip-row">
                {project.tech.slice(0, 5).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <ProjectLinks links={project.links} />
            </div>
            {project.heroMedia.type === "video" ? <VideoPreview media={project.heroMedia} /> : <ProjectImage media={project.heroMedia} />}
          </article>
        ))}
      </div>

      <div className="secondary-project-grid">
        {projects.slice(2).map((project) => (
          <article className="case-card compact-case" key={project.slug}>
            <div className="case-media-small">
              <Image src={project.heroMedia.src} alt={project.heroMedia.alt} width={900} height={560} />
            </div>
            <div className="case-meta">
              <span>{project.category}</span>
              <span>{project.year}</span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <div className="compact-metrics">
              <strong>{project.primaryMetric.value}</strong>
              <span>{project.primaryMetric.label}</span>
            </div>
            <ProjectLinks links={project.links} />
          </article>
        ))}
      </div>

      <article className="resume-system-card">
        <div>
          <span>{resumeScreening.category}</span>
          <h3>{resumeScreening.title}</h3>
          <p>{resumeScreening.summary}</p>
          <div className="chip-row">
            {resumeScreening.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
        <div className="resume-metric-grid">
          {resumeScreening.metrics.map((metric) => (
            <div key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
