import { GlowButton } from "@/components/glow-button";
import { MediaWall } from "@/components/media-wall";
import { NeuralHero } from "@/components/neural-hero";
import { PageTransition } from "@/components/page-transition";
import { ProjectLab } from "@/components/project-lab";
import { Reveal } from "@/components/reveal";
import { SocialLinks } from "@/components/social-links";
import { heroStats } from "@/lib/portfolio-data";

const skills = [
  {
    group: "Modeling",
    items: ["Classification", "Regression", "Random Forest", "XGBoost", "Cross-Validation"]
  },
  {
    group: "AI Systems",
    items: ["NLP", "CNNs", "Transformers", "TensorFlow", "PyTorch"]
  },
  {
    group: "Data & Delivery",
    items: ["Pandas", "NumPy", "EDA", "SHAP", "Docker", "AWS", "REST APIs", "Streamlit"]
  }
];

const experience = [
  {
    role: "Machine Learning Intern",
    company: "Unified Mentor",
    period: "Jan 2026 - May 2026",
    points: [
      "Developed ML workflows across 5+ datasets with feature engineering, training, and evaluation in Python.",
      "Improved model evaluation efficiency by 30% through optimized validation pipelines.",
      "Analyzed 10K+ records and improved model stability across three training iterations."
    ]
  },
  {
    role: "AI / ML Intern",
    company: "Evosta Ventures",
    period: "Feb 2026 - Mar 2026",
    points: [
      "Conducted ML experiments across 4+ datasets and improved preprocessing consistency by 25%.",
      "Evaluated models using accuracy, precision, recall, and F1-score.",
      "Maintained structured experiment tracking for reproducible model results."
    ]
  }
];

const certifications = [
  "Top 1100 / 32,000 - Amazon ML Hackathon 2025",
  "AWS Certified Solutions Architect - Associate",
  "IBM Adroit Foundation - Generative AI",
  "Coursera - Applied Machine Learning in Python"
];

export default function HomePage() {
  return (
    <PageTransition>
      <main>
        <section id="hero" className="shell grid min-h-[calc(100vh-72px)] items-center gap-10 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
          <Reveal className="max-w-3xl">
            <p className="section-kicker mb-5 text-xs">Machine Learning Engineer // AI Engineer // Data Scientist</p>
            <h1 className="font-display text-5xl font-semibold uppercase leading-[0.95] tracking-[0.04em] text-white md:text-7xl">
              Raghav Sharma
            </h1>
            <h2 className="mt-5 max-w-2xl text-2xl font-semibold leading-tight text-blue-100 md:text-3xl">
              Practical AI systems for NLP, vision, and predictive analytics.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
              I build practical AI and ML systems across NLP, computer vision, and predictive analytics - turning datasets into deployable workflows, measurable model gains, and business-ready insights.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <GlowButton href="#projects" arrow>
                View Projects
              </GlowButton>
              <GlowButton href="/Raghav_Sharma_Resume.pdf" variant="ghost">
                Download Resume
              </GlowButton>
              <GlowButton href="https://github.com/revron23" variant="outline">
                GitHub
              </GlowButton>
            </div>
          </Reveal>

          <Reveal className="relative">
            <NeuralHero />
          </Reveal>
        </section>

        <section aria-label="Portfolio metrics" className="shell grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {heroStats.map((metric) => (
            <Reveal key={metric.label}>
              <div className="glass-panel hover-panel rounded-[22px] p-5">
                <p className="font-display text-3xl text-white">{metric.value}</p>
                <p className="mt-2 text-sm text-slate-400">{metric.label}</p>
              </div>
            </Reveal>
          ))}
        </section>

        <section id="workflow" className="shell py-20 md:py-28">
          <Reveal className="mb-10 max-w-3xl">
            <p className="section-kicker mb-4 text-xs">ML Engineering Workflow</p>
            <h2 className="font-display text-3xl uppercase tracking-[0.08em] text-white md:text-5xl">How I Build ML Systems</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              From raw data to evaluated models and deployable dashboards, my projects follow a clear engineering workflow.
            </p>
          </Reveal>
          <Reveal>
            <MediaWall />
          </Reveal>
        </section>

        <section id="projects" className="shell py-20 md:py-28">
          <Reveal className="mb-10 max-w-3xl">
            <p className="section-kicker mb-4 text-xs">Selected AI Systems</p>
            <h2 className="font-display text-3xl uppercase tracking-[0.08em] text-white md:text-5xl">Selected AI Systems With Measurable Impact</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              A closer look at the ML systems I built - including the problem, model workflow, technical stack, and measurable outcome.
            </p>
          </Reveal>
          <Reveal>
            <ProjectLab />
          </Reveal>
        </section>

        <section id="skills" className="shell py-20 md:py-28">
          <Reveal className="mb-10 max-w-3xl">
            <p className="section-kicker mb-4 text-xs">Technical Stack</p>
            <h2 className="font-display text-3xl uppercase tracking-[0.08em] text-white md:text-5xl">Skills Recruiters Can Map To Work</h2>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {skills.map((skill) => (
              <Reveal key={skill.group}>
                <div className="glass-panel hover-panel h-full rounded-[24px] p-6">
                  <h3 className="font-display text-xl uppercase tracking-[0.08em] text-white">{skill.group}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-300">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="experience" className="shell py-20 md:py-28">
          <Reveal className="mb-10 max-w-3xl">
            <p className="section-kicker mb-4 text-xs">Experience</p>
            <h2 className="font-display text-3xl uppercase tracking-[0.08em] text-white md:text-5xl">Internship Work</h2>
          </Reveal>
          <div className="grid gap-5">
            {experience.map((item) => (
              <Reveal key={`${item.company}-${item.period}`}>
                <article className="glass-panel hover-panel rounded-[24px] p-6 md:p-7">
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="font-display text-2xl uppercase tracking-[0.06em] text-white">{item.role}</h3>
                      <p className="mt-1 text-slate-300">{item.company}</p>
                    </div>
                    <p className="font-display text-sm uppercase tracking-[0.18em] text-blue-200">{item.period}</p>
                  </div>
                  <div className="mt-6 grid gap-3 md:grid-cols-3">
                    {item.points.map((point) => (
                      <p key={point} className="rounded-2xl border border-white/8 bg-white/[0.035] p-4 text-sm leading-relaxed text-slate-300">
                        {point}
                      </p>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="shell grid gap-8 py-20 md:grid-cols-[0.95fr_1.05fr] md:py-28">
          <Reveal>
            <div>
              <p className="section-kicker mb-4 text-xs">Recognition</p>
              <h2 className="font-display text-3xl uppercase tracking-[0.08em] text-white md:text-5xl">Credentials</h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid gap-3">
              {certifications.map((item) => (
                <p key={item} className="glass-panel hover-panel rounded-[18px] p-4 text-slate-200">
                  {item}
                </p>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="contact" className="shell py-20 md:py-28">
          <Reveal className="mb-10 max-w-3xl">
            <p className="section-kicker mb-4 text-xs">Contact</p>
            <h2 className="font-display text-3xl uppercase tracking-[0.08em] text-white md:text-5xl">Build Something Data-driven</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              Reach out for ML internships, AI engineering roles, data science work, or project collaborations.
            </p>
          </Reveal>
          <Reveal>
            <SocialLinks />
          </Reveal>
        </section>
      </main>
    </PageTransition>
  );
}
