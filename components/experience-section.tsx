import { experience } from "@/lib/portfolio-data";

export function ExperienceSection() {
  return (
    <section className="section-shell experience-section" id="experience" aria-labelledby="experience-heading">
      <div className="section-kicker">Experience</div>
      <div className="section-heading-row experience-heading-row">
        <div>
          <h2 id="experience-heading">Professional experience applying ML workflows</h2>
          <p>
            Applied machine learning experimentation, preprocessing, evaluation, and analysis across real datasets with reproducible tracking and measurable improvements.
          </p>
        </div>
        <div className="experience-year">2026</div>
      </div>

      <div className="experience-path">
        {experience.map((item, index) => (
          <article className="experience-card" key={`${item.company}-${item.period}`}>
            <div className="experience-marker" aria-hidden="true">
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="experience-content">
              <div className="experience-topline">
                <span>{item.period}</span>
                <span>{item.company}</span>
              </div>
              <h3>{item.role}</h3>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="chip-row experience-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
