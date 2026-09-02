export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectLink = {
  label: string;
  href: string;
  kind: "internal" | "external" | "download";
};

export type ProjectMedia = {
  type: "image" | "video" | "pdf";
  src: string;
  poster?: string;
  alt: string;
  caption?: string;
};

export type ProjectCase = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  status: string;
  year: string;
  role: string;
  summary: string;
  problem: string;
  solution: string;
  outcome: string;
  primaryMetric: ProjectMetric;
  metrics: ProjectMetric[];
  tech: string[];
  workflow: string[];
  links: ProjectLink[];
  heroMedia: ProjectMedia;
  gallery: ProjectMedia[];
  notes: string[];
};

export const profile = {
  name: "Raghav Sharma",
  eyebrow: "Machine Learning Engineer // AI Engineer // Data Scientist",
  headline: "Practical AI systems for NLP, vision, and predictive analytics",
  summary:
    "I build evaluated machine learning workflows from messy data to usable dashboards, explainable results, and recruiter-ready case studies.",
  education: "B.Tech CSE AI & ML, VIT Bhopal University, 2022-2026",
  cgpa: "CGPA 8.13",
  email: "raghav140476@gmail.com",
  phoneDisplay: "+91 9079211233",
  phoneHref: "tel:+919079211233",
  linkedin: "https://www.linkedin.com/in/revron23/",
  github: "https://github.com/revron23",
  resume: "/RaghavResume.pdf",
};

export const heroStats: ProjectMetric[] = [
  { value: "6+", label: "ML systems built" },
  { value: "10K+", label: "records analyzed" },
  { value: "95.57%", label: "best CNN accuracy" },
  { value: "0.88", label: "churn ROC-AUC" },
];

export const experience = [
  {
    role: "AI / ML Intern",
    company: "Evoastra Ventures",
    period: "Feb 2026 - Mar 2026",
    points: [
      "Conducted ML experimentation across 4+ datasets.",
      "Enhanced preprocessing consistency by 25%.",
      "Evaluated models using accuracy, precision, recall, and F1-score metrics.",
      "Maintained structured experiment tracking for reproducibility.",
    ],
    tags: ["Machine Learning", "Experimentation", "Model Evaluation", "Python"],
  },
  {
    role: "Machine Learning Intern",
    company: "Unified Mentor",
    period: "Jan 2026 - May 2026",
    points: [
      "Developed ML workflows across 5+ datasets.",
      "Worked across feature engineering, training, and evaluation.",
      "Improved model evaluation efficiency by 30%.",
      "Analyzed 10K+ records and improved model stability across 3 training iterations.",
    ],
    tags: ["Machine Learning", "Data Analysis", "Feature Engineering", "Model Evaluation"],
  },
];

export const skillGroups = [
  {
    title: "ML & Modeling",
    items: ["Classification", "Regression", "Random Forest", "XGBoost", "Cross-Validation", "Feature Engineering"],
  },
  {
    title: "Deep Learning",
    items: ["CNNs", "Transformers", "TensorFlow", "PyTorch", "Embeddings", "NLP"],
  },
  {
    title: "Data & Delivery",
    items: ["Python", "SQL", "Pandas", "NumPy", "EDA", "SHAP", "Streamlit", "REST APIs", "Docker", "AWS"],
  },
];

export const projects: ProjectCase[] = [
  {
    slug: "churn-risk-scoring",
    title: "Customer Churn Prediction & Risk Dashboard",
    shortTitle: "Churn Risk Scoring",
    category: "Predictive ML / Explainability",
    status: "Live dashboard",
    year: "2026",
    role: "ML pipeline, feature engineering, evaluation, dashboard UI",
    summary:
      "A supervised churn prediction system that turns customer records into risk scores, SHAP-backed explanations, and dashboard-ready decisions.",
    problem:
      "Customer churn risk is hard to prioritize when teams only see raw customer records and disconnected business signals.",
    solution:
      "Built an end-to-end ML workflow with preprocessing, engineered features, model comparison, explainability views, and a Streamlit dashboard.",
    outcome:
      "The final system made churn risk easier to inspect, compare, and explain through dashboard workflows instead of raw tables.",
    primaryMetric: { value: "0.88", label: "ROC-AUC" },
    metrics: [
      { value: "0.86", label: "accuracy" },
      { value: "0.74", label: "precision" },
      { value: "0.58", label: "recall" },
      { value: "0.65", label: "F1-score" },
    ],
    tech: ["Python", "Scikit-learn", "XGBoost", "SHAP", "Streamlit", "Pandas"],
    workflow: ["Clean data", "Engineer features", "Train models", "Explain risk", "Dashboard"],
    links: [
      { label: "Case Study", href: "/projects/churn-risk-scoring", kind: "internal" },
      { label: "Live Demo", href: "https://bank-churn-risk-scoring-bk5g98hnwabutwr9dqfcgf.streamlit.app/", kind: "external" },
      { label: "GitHub", href: "https://github.com/revron23/bank-churn-risk-scoring", kind: "external" },
    ],
    heroMedia: {
      type: "video",
      src: "/projects/churn/churn-demo.mp4",
      poster: "/projects/churn/churn_home.png",
      alt: "Churn risk dashboard demo video",
      caption: "Interactive Streamlit dashboard demo, shown with native video controls.",
    },
    gallery: [
      { type: "image", src: "/projects/churn/churn_home.png", alt: "Churn dashboard home screen" },
      { type: "image", src: "/projects/churn/churn_high_risk.png", alt: "High-risk churn customer analysis" },
      { type: "image", src: "/projects/churn/churn_prediction.png", alt: "Churn prediction panel" },
      { type: "image", src: "/projects/churn/churn_shap.png", alt: "SHAP explainability view" },
      { type: "image", src: "/projects/churn/churn_what_if.png", alt: "Churn what-if simulator" },
    ],
    notes: [
      "Weighted ensemble using Random Forest and XGBoost.",
      "Explainability flow includes SHAP and partial dependence style views.",
      "Dashboard supports risk calculator and probability visualization workflows.",
    ],
  },
  {
    slug: "uac-capacity-analytics",
    title: "System Capacity and Care Load Analytics for UAC",
    shortTitle: "UAC Capacity Analytics",
    category: "Forecasting / Operations Analytics",
    status: "Live dashboard",
    year: "2026",
    role: "Forecasting model, KPI design, scenario simulator, dashboard build",
    summary:
      "A capacity analytics dashboard for monitoring care-load pressure, backlog flow, anomalies, and 7-day operational forecasts.",
    problem:
      "Operational teams need a clearer view of care-load pressure, backlog trends, and near-term capacity risk across changing system conditions.",
    solution:
      "Built a Streamlit analytics system with KPI monitoring, pressure anomaly views, a Random Forest 7-day prediction model, and scenario simulation.",
    outcome:
      "The dashboard connects current load, forecasted arrivals, and model insight views so capacity pressure is easier to monitor and explain.",
    primaryMetric: { value: "0.8767", label: "R2 score" },
    metrics: [
      { value: "27.82", label: "MAE" },
      { value: "33.83", label: "RMSE" },
      { value: "7-day", label: "forecast horizon" },
      { value: "RF", label: "regressor" },
    ],
    tech: ["Python", "Random Forest", "Streamlit", "Pandas", "Analytics", "Forecasting"],
    workflow: ["Load signals", "Backlog flow", "Pressure anomaly", "7-day model", "Scenario view"],
    links: [
      { label: "Case Study", href: "/projects/uac-capacity-analytics", kind: "internal" },
      { label: "Live Demo", href: "https://system-capacity-and-care-load-analytics-for-unaccompanied-chil.streamlit.app/", kind: "external" },
      { label: "GitHub", href: "https://github.com/revron23/system-capacity-and-care-load-analytics-for-unaccompanied-children", kind: "external" },
    ],
    heroMedia: {
      type: "video",
      src: "/projects/uac/uac-demo.mp4",
      poster: "/projects/uac/uac_home.png",
      alt: "UAC capacity analytics dashboard demo video",
      caption: "Live dashboard walkthrough, embedded without autoplay.",
    },
    gallery: [
      { type: "image", src: "/projects/uac/uac_home.png", alt: "UAC dashboard overview" },
      { type: "image", src: "/projects/uac/uac_prediction.png", alt: "UAC 7-day prediction view" },
      { type: "image", src: "/projects/uac/uac_pressure_anomalies.png", alt: "UAC pressure anomaly chart" },
      { type: "image", src: "/projects/uac/uac_backlog_flow.png", alt: "UAC backlog flow view" },
      { type: "image", src: "/projects/uac/uac_model_insights.png", alt: "UAC model insights" },
      { type: "image", src: "/projects/uac/uac_system_mix.png", alt: "UAC system mix analytics" },
    ],
    notes: [
      "Random Forest Regressor used for 7-day arrival prediction.",
      "Dashboard includes pressure, volatility, backlog, and scenario simulation views.",
      "Metrics are reported as model performance, not causal claims.",
    ],
  },
  {
    slug: "gait-abnormality-detection",
    title: "Gait Abnormality Detection using CNN",
    shortTitle: "Gait CNN Detection",
    category: "Computer Vision / Deep Learning",
    status: "Research project",
    year: "2026",
    role: "CNN architecture, model comparison, validation analysis, research write-up",
    summary:
      "A research-focused CNN classification project for detecting gait abnormalities from ground reaction force based gait data.",
    problem:
      "Detecting gait abnormalities manually can be slow and inconsistent across samples, especially when patterns need comparative model evidence.",
    solution:
      "Designed and evaluated a multi-layer CNN against traditional ML baselines using training curves, confusion matrices, and 5-fold validation.",
    outcome:
      "The CNN reached approximately 95.57% accuracy and outperformed classical ML baselines in the reported comparison.",
    primaryMetric: { value: "95.57%", label: "CNN accuracy" },
    metrics: [
      { value: "5-fold", label: "cross-validation" },
      { value: "0.96", label: "F1-score" },
      { value: "18-22%", label: "baseline improvement" },
      { value: "1,200+", label: "samples" },
    ],
    tech: ["Python", "TensorFlow", "Keras", "Scikit-learn", "CNN", "Matplotlib"],
    workflow: ["Gait samples", "CNN blocks", "Feature maps", "Validation", "Classification"],
    links: [
      { label: "Case Study", href: "/projects/gait-abnormality-detection", kind: "internal" },
      { label: "GitHub", href: "https://github.com/revron23/gait-abnormality-detection-cnn", kind: "external" },
    ],
    heroMedia: {
      type: "image",
      src: "/projects/gait/gait_architecture.png",
      alt: "CNN architecture diagram for gait abnormality detection",
      caption: "Model architecture and validation visuals from the research project.",
    },
    gallery: [
      { type: "image", src: "/projects/gait/gait_architecture.png", alt: "CNN gait architecture" },
      { type: "image", src: "/projects/gait/gait_model_comparison.png", alt: "Gait model comparison chart" },
      { type: "image", src: "/projects/gait/gait_training_validation.png", alt: "Gait CNN training and validation curve" },
      { type: "image", src: "/projects/gait/gait_confusion_cnn.png", alt: "Gait CNN confusion matrix" },
      { type: "image", src: "/projects/gait/gait_5fold_cv.png", alt: "Gait 5-fold cross-validation results" },
      { type: "image", src: "/projects/gait/gait_dataset_overview.png", alt: "Gait dataset overview" },
      { type: "image", src: "/projects/gait/gait_paper_first_page.png", alt: "First page of gait research paper" },
    ],
    notes: [
      "Traditional ML baselines included KNN, SVM, and Logistic Regression.",
      "Reported CNN accuracy is approximate because the source states it as around 95.57%.",
      "The page avoids medical deployment claims and presents this as research work.",
    ],
  },
  {
    slug: "bitcoin-sentiment-analysis",
    title: "Bitcoin Sentiment Analysis and Trader Behavior Study",
    shortTitle: "Bitcoin Sentiment Study",
    category: "Data Analysis / Risk Context",
    status: "Analysis report",
    year: "2026",
    role: "Data validation, feature engineering, statistical analysis, reporting",
    summary:
      "A historical analysis of crypto trader behavior across market sentiment regimes, using robust statistics and visual risk summaries.",
    problem:
      "Sentiment dashboards often show broad market emotion without connecting it to realized trader outcomes and tail-risk behavior.",
    solution:
      "Built a merged analysis across trades, accounts, symbols, dates, and sentiment regimes with robust regression and regime-level risk charts.",
    outcome:
      "The report frames sentiment as a risk-context variable, not a standalone trading signal or causal explanation.",
    primaryMetric: { value: "211K+", label: "trades analyzed" },
    metrics: [
      { value: "32", label: "accounts" },
      { value: "246", label: "symbols" },
      { value: "479", label: "trading dates" },
      { value: "HC3", label: "robust OLS" },
    ],
    tech: ["Python", "Pandas", "Statsmodels", "Matplotlib", "EDA", "Regression"],
    workflow: ["Merge data", "Validate fields", "Regime split", "Tail risk", "Report"],
    links: [
      { label: "Case Study", href: "/projects/bitcoin-sentiment-analysis", kind: "internal" },
      { label: "GitHub", href: "https://github.com/revron23/bitcoin-sentiment-analysis", kind: "external" },
      { label: "Report PDF", href: "/projects/bitcoin/analysis-report.pdf", kind: "download" },
    ],
    heroMedia: {
      type: "image",
      src: "/projects/bitcoin/bitcoin_regime_performance.png",
      alt: "Bitcoin sentiment regime performance chart",
      caption: "Historical sentiment-regime analysis from the report visuals.",
    },
    gallery: [
      { type: "image", src: "/projects/bitcoin/bitcoin_regime_performance.png", alt: "Bitcoin regime performance" },
      { type: "image", src: "/projects/bitcoin/bitcoin_tail_loss_risk.png", alt: "Bitcoin tail loss risk by regime" },
      { type: "image", src: "/projects/bitcoin/bitcoin_sentiment_change.png", alt: "Bitcoin sentiment change chart" },
      { type: "image", src: "/projects/bitcoin/bitcoin_regression_coefficients.png", alt: "Bitcoin regression coefficients" },
      { type: "image", src: "/projects/bitcoin/bitcoin_symbol_regime_heatmap.png", alt: "Bitcoin symbol regime heatmap" },
      { type: "image", src: "/projects/bitcoin/bitcoin_trade_size_by_regime.png", alt: "Bitcoin trade size by regime" },
      { type: "image", src: "/projects/bitcoin/bitcoin_top_bottom_traders.png", alt: "Bitcoin top and bottom traders" },
    ],
    notes: [
      "The analysis is observational and historical, not financial advice.",
      "Findings are presented as risk context, not causal trading signals.",
      "Dataset coverage: 2023-05-01 to 2025-05-01.",
    ],
  },
];

export const resumeScreening = {
  title: "AI Resume Screening System",
  category: "NLP / Ranking System",
  summary:
    "An NLP ranking workflow that parses resumes, creates embeddings, and ranks candidates against job requirements.",
  metrics: [
    { value: "47%", label: "matching accuracy lift" },
    { value: "5,000+", label: "resumes processed" },
    { value: "8 min", label: "screening time from 3 hours" },
    { value: "1,200+/day", label: "requests supported" },
  ],
  tech: ["Python", "NLP", "TensorFlow", "Embeddings"],
};

export const jarvisTeaser = {
  title: "JARVIS AI Assistant",
  status: "In active development",
  summary:
    "A personal AI assistant concept focused on voice-style workflows, task context, and practical automation experiments.",
  tech: ["Python", "LLMs", "Automation", "APIs"],
};

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}



