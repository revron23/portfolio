import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ImageGallery } from "@/components/image-gallery";
import { ProjectImage, VideoPreview } from "@/components/project-media";
import { getProjectBySlug, projects } from "@/lib/portfolio-data";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found | Raghav Sharma" };
  }

  return {
    title: `${project.title} | Raghav Sharma`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const externalLinks = project.links.filter((link) => link.kind !== "internal");

  return (
    <main>
      <section className="project-hero section-shell">
        <Link href="/#projects" className="text-link">
          Back to projects
        </Link>
        <div className="project-hero-grid">
          <div>
            <p className="eyebrow">{project.category}</p>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
            <div className="hero-actions">
              {externalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target={link.kind === "external" ? "_blank" : undefined}
                  rel={link.kind === "external" ? "noreferrer" : undefined}
                  className={link.kind === "download" ? "btn-secondary" : "btn-primary"}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="case-metric-panel">
            <div>
              <span>Main result</span>
              <strong>{project.primaryMetric.value}</strong>
              <small>{project.primaryMetric.label}</small>
            </div>
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell media-section">
        {project.heroMedia.type === "video" ? <VideoPreview media={project.heroMedia} /> : <ProjectImage media={project.heroMedia} priority />}
      </section>

      <section className="section-shell story-grid">
        <article>
          <span>Problem</span>
          <p>{project.problem}</p>
        </article>
        <article>
          <span>Solution</span>
          <p>{project.solution}</p>
        </article>
        <article>
          <span>Outcome</span>
          <p>{project.outcome}</p>
        </article>
      </section>

      <section className="section-shell detail-grid">
        <article className="detail-card">
          <h2>Workflow</h2>
          <div className="workflow-stack">
            {project.workflow.map((step, index) => (
              <div key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step}</strong>
              </div>
            ))}
          </div>
        </article>
        <article className="detail-card">
          <h2>Role and technical focus</h2>
          <p>{project.role}</p>
          <div className="chip-row">
            {project.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </article>
        <article className="detail-card">
          <h2>Notes</h2>
          <ul>
            {project.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section-shell">
        <div className="section-heading-row">
          <div>
            <div className="section-kicker">Project media</div>
            <h2>Real screens and analysis visuals</h2>
          </div>
        </div>
        <ImageGallery items={project.gallery} />
      </section>
    </main>
  );
}
