"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

import { workflowSteps, workflowTimeline } from "@/lib/portfolio-data";

export function MediaWall() {
  const [active, setActive] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="grid gap-6">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {workflowSteps.map((step, index) => {
          const selected = active === index;

          return (
            <button
              key={step.title}
              type="button"
              data-cursor="interactive"
              aria-pressed={selected}
              onClick={() => setActive(index)}
              className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/70"
            >
              <div className={`workflow-card glass-panel relative h-full overflow-hidden rounded-[26px] border p-5 transition ${selected ? "border-blue-200/44 bg-blue-300/8" : "border-white/10"}`}>
                <div className="absolute inset-0 tech-mesh opacity-30" />
                <div className="relative z-10">
                  <div className="mb-8 flex items-center justify-between gap-4">
                    <span className="grid size-12 place-items-center rounded-2xl border border-blue-300/22 bg-blue-300/10 font-display text-sm text-blue-100">
                      {step.visual}
                    </span>
                    <motion.span
                      className="h-px flex-1 bg-[linear-gradient(90deg,transparent,#72f0ff,#9b5cff,transparent)]"
                      animate={selected && !shouldReduceMotion ? { opacity: [0.35, 1, 0.35] } : undefined}
                      transition={{ duration: 1.6, repeat: Infinity }}
                    />
                  </div>
                  <h3 className="font-display text-xl uppercase tracking-[0.06em] text-white">{step.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{step.text}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="glass-panel rounded-[26px] p-5 md:p-6">
        <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-kicker text-[10px]">AI Engineering Workflow</p>
            <h3 className="mt-2 font-display text-2xl uppercase tracking-[0.06em] text-white">Problem to Dashboard/API</h3>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-400">
            A practical path for turning raw records into evaluated, explainable, and presentation-ready ML outputs.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-6">
          {workflowTimeline.map((item, index) => (
            <div key={item} className="relative rounded-2xl border border-white/8 bg-white/[0.035] px-3 py-4 text-center">
              <motion.span
                className="mx-auto mb-3 block h-2 w-2 rounded-full bg-blue-200 shadow-[0_0_18px_rgba(74,168,255,0.8)]"
                animate={shouldReduceMotion ? undefined : { scale: [1, 1.55, 1], opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 1.8, delay: index * 0.12, repeat: Infinity }}
              />
              <p className="text-sm text-slate-200">{item}</p>
              {index < workflowTimeline.length - 1 ? (
                <span className="absolute left-[calc(50%+1.2rem)] top-5 hidden h-px w-[calc(100%-2.4rem)] bg-blue-300/24 md:block" />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
