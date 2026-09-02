"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const previews = [
  {
    title: "Churn Risk Scoring",
    label: "Explainable ML Dashboard",
    metric: "0.88 ROC-AUC",
    badge: "Live dashboard",
    href: "/projects/churn-risk-scoring",
    image: "/projects/churn/churn_home.png",
    alt: "Churn risk scoring dashboard preview",
  },
  {
    title: "UAC Capacity Analytics",
    label: "Forecasting and Operations",
    metric: "R2 0.8767",
    badge: "7-day forecast",
    href: "/projects/uac-capacity-analytics",
    image: "/projects/uac/uac_prediction.png",
    alt: "UAC prediction dashboard preview",
  },
  {
    title: "Gait CNN Detection",
    label: "Computer Vision Research",
    metric: "95.57% accuracy",
    badge: "5-fold CV",
    href: "/projects/gait-abnormality-detection",
    image: "/projects/gait/gait_model_comparison.png",
    alt: "Gait model comparison chart preview",
  },
  {
    title: "Bitcoin Sentiment Study",
    label: "Risk Context Analysis",
    metric: "211K+ trades",
    badge: "Report",
    href: "/projects/bitcoin-sentiment-analysis",
    image: "/projects/bitcoin/bitcoin_regime_performance.png",
    alt: "Bitcoin sentiment regime analysis chart preview",
  },
];

export function HeroWorkPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = previews[activeIndex];

  return (
    <aside className="work-preview" aria-label="Selected work preview">
      <div className="work-preview-topline">
        <span>Selected work</span>
        <span>{active.badge}</span>
      </div>

      <Link href={active.href} className="work-preview-media" aria-label={`Open case study for ${active.title}`}>
        <Image src={active.image} alt={active.alt} width={980} height={620} priority className="work-preview-image" />
      </Link>

      <div className="work-preview-body">
        <div>
          <h3>{active.title}</h3>
          <p>{active.label}</p>
        </div>
        <div className="work-preview-metric">
          <strong>{active.metric}</strong>
          <span>Verified project result</span>
        </div>
      </div>

      <div className="work-preview-tabs" role="tablist" aria-label="Switch selected work preview">
        {previews.map((preview, index) => (
          <button
            key={preview.title}
            type="button"
            role="tab"
            aria-selected={activeIndex === index}
            className={activeIndex === index ? "active" : undefined}
            onClick={() => setActiveIndex(index)}
          >
            {preview.title.split(" ")[0]}
          </button>
        ))}
      </div>
    </aside>
  );
}
