export const heroStats = [
  { value: "6+", label: "ML Systems Built" },
  { value: "10K+", label: "Records Analyzed" },
  { value: "95.6%", label: "Best Model Accuracy" },
  { value: "1,200+/day", label: "Requests Supported" }
];

export const heroModes = [
  {
    label: "NLP",
    title: "Resume Intelligence Engine",
    metric: "1,200+/day",
    metricLabel: "supported requests",
    caption: "Embedding similarity, ranking, and screening workflow",
    pipeline: ["Parse", "Embed", "Rank", "Shortlist"]
  },
  {
    label: "Vision",
    title: "Gait Pattern Classifier",
    metric: "95.6%",
    metricLabel: "validation accuracy",
    caption: "CNN-based abnormality detection from movement samples",
    pipeline: ["Samples", "CNN Blocks", "Feature Maps", "Signal"]
  },
  {
    label: "Risk",
    title: "Churn Risk Engine",
    metric: "0.91",
    metricLabel: "ROC-AUC",
    caption: "Feature engineering, model comparison, and explainable risk scoring",
    pipeline: ["Clean", "Engineer", "Train", "Explain"]
  }
] as const;

export type PortfolioProject = {
  category: string;
  title: string;
  problem: string;
  solution: string;
  mainMetric: string;
  mainMetricLabel: string;
  metrics: string[];
  pipeline: string[];
  tech: string[];
  links: {
    caseStudy: string;
    github: string;
    demo: string;
  };
};

export const projects: PortfolioProject[] = [
  {
    category: "NLP / Ranking System",
    title: "AI Resume Screening System",
    problem: "Recruiters manually screen large resume batches, making shortlisting slow and inconsistent.",
    solution: "Built an NLP ranking workflow using embedding similarity to match resumes against job requirements.",
    mainMetric: "94%",
    mainMetricLabel: "matching accuracy lift",
    metrics: ["5,000+ resumes processed", "3 hours to 8 minutes screening time", "1,200+ requests/day supported"],
    pipeline: ["Resume Upload", "Text Parsing", "Embeddings", "Similarity Ranking", "Shortlist"],
    tech: ["Python", "NLP", "TensorFlow", "Embeddings"],
    links: { caseStudy: "#", github: "#", demo: "#" }
  },
  {
    category: "Predictive ML / Risk Scoring",
    title: "Customer Churn Prediction & Risk Dashboard",
    problem: "Customer churn risk is hard to prioritize when teams only see raw customer records.",
    solution: "Built a supervised ML pipeline with engineered features, model comparison, SHAP insights, and a Streamlit dashboard.",
    mainMetric: "91%",
    mainMetricLabel: "ROC-AUC score",
    metrics: ["10K+ records analyzed", "25+ engineered features", "32% fewer false negatives", "100+ dashboard predictions"],
    pipeline: ["Data Cleaning", "Feature Engineering", "Model Training", "SHAP Explainability", "Risk Dashboard"],
    tech: ["Python", "Scikit-learn", "SHAP", "Streamlit", "XGBoost"],
    links: { caseStudy: "#", github: "#", demo: "#" }
  },
  {
    category: "Computer Vision / CNN",
    title: "Gait Abnormality Detection using CNN",
    problem: "Detecting gait abnormalities manually can be slow and inconsistent across samples.",
    solution: "Designed a CNN-based classification pipeline to identify abnormal movement patterns from gait data.",
    mainMetric: "95.6%",
    mainMetricLabel: "validation accuracy",
    metrics: ["1,200+ samples", "F1-score: 0.96", "18-22% better than baseline ML models"],
    pipeline: ["Input Samples", "CNN Blocks", "Feature Maps", "Classification", "Abnormality Signal"],
    tech: ["TensorFlow", "CNN", "Deep Learning", "Python"],
    links: { caseStudy: "#", github: "#", demo: "#" }
  }
];

export const workflowSteps = [
  {
    title: "Understand the Problem",
    visual: "01",
    text: "Define the prediction goal, success metric, and user-facing outcome before choosing a model."
  },
  {
    title: "Prepare the Data",
    visual: "02",
    text: "Clean records, engineer features, handle imbalance, and structure datasets for reproducible experiments."
  },
  {
    title: "Train & Evaluate",
    visual: "03",
    text: "Compare models using accuracy, precision, recall, F1-score, ROC-AUC, and validation performance."
  },
  {
    title: "Deploy & Explain",
    visual: "04",
    text: "Build dashboards or API-ready workflows and communicate results with SHAP or clear metrics."
  }
];

export const workflowTimeline = ["Problem", "Data", "Features", "Model", "Evaluation", "Dashboard/API"];

