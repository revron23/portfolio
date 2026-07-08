"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";

import { heroModes } from "@/lib/portfolio-data";

const nodes = [
  [12, 24],
  [26, 62],
  [42, 34],
  [56, 72],
  [70, 26],
  [84, 56]
] as const;

export function NeuralHero() {
  const [active, setActive] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const current = heroModes[active];

  const connections = useMemo(
    () => [
      [nodes[0], nodes[2]],
      [nodes[1], nodes[2]],
      [nodes[2], nodes[4]],
      [nodes[2], nodes[3]],
      [nodes[3], nodes[5]],
      [nodes[4], nodes[5]]
    ],
    []
  );

  return (
    <div className="tech-stage relative min-h-[500px] overflow-hidden rounded-[30px] border border-white/10 p-5 md:p-7">
      <div className="absolute inset-0 tech-mesh" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {connections.map(([start, end], index) => (
          <motion.line
            key={`${start[0]}-${end[0]}`}
            x1={start[0]}
            y1={start[1]}
            x2={end[0]}
            y2={end[1]}
            stroke="rgba(124,157,255,0.32)"
            strokeWidth="0.35"
            initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.2 }}
            animate={shouldReduceMotion ? undefined : { pathLength: 1, opacity: [0.25, 0.78, 0.35] }}
            transition={{ duration: 2.4, delay: index * 0.14, repeat: Infinity, repeatType: "reverse" }}
          />
        ))}
      </svg>

      {nodes.map(([x, y], index) => (
        <motion.span
          key={`${x}-${y}`}
          className="absolute size-4 rounded-full border border-blue-200/70 bg-blue-300 shadow-[0_0_28px_rgba(74,168,255,0.72)]"
          style={{ left: `${x}%`, top: `${y}%` }}
          animate={shouldReduceMotion ? undefined : { scale: [0.86, 1.2, 0.86], opacity: [0.58, 1, 0.58] }}
          transition={{ duration: 2.6, delay: index * 0.16, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="relative z-10 flex h-full min-h-[446px] flex-col justify-between gap-8">
        <div>
          <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="AI system preview modes">
            {heroModes.map((mode, index) => (
              <button
                key={mode.label}
                type="button"
                role="tab"
                aria-selected={active === index}
                data-cursor="interactive"
                onClick={() => setActive(index)}
                className={`rounded-full border px-4 py-2 font-display text-xs uppercase tracking-[0.18em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/70 ${
                  active === index
                    ? "border-blue-200 bg-[linear-gradient(135deg,#9b5cff,#4aa8ff)] text-white shadow-[0_0_28px_rgba(74,168,255,0.22)]"
                    : "border-white/12 bg-white/6 text-slate-200 hover:border-blue-200/50 hover:text-white"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <div className="rounded-[24px] border border-white/10 bg-slate-950/48 p-4 backdrop-blur">
            <p className="section-kicker mb-3 text-[10px]">AI System Dashboard</p>
            <div className="grid gap-3 sm:grid-cols-4">
              {current.pipeline.map((step, index) => (
                <div key={step} className="relative rounded-2xl border border-white/8 bg-white/[0.035] px-3 py-3">
                  <span className="font-display text-[10px] uppercase tracking-[0.16em] text-blue-200">0{index + 1}</span>
                  <p className="mt-1 text-sm text-slate-200">{step}</p>
                  {index < current.pipeline.length - 1 ? <span className="hidden sm:block absolute -right-2 top-1/2 h-px w-4 bg-blue-300/50" /> : null}
                </div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          key={current.title}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-md rounded-[26px] border border-white/10 bg-slate-950/62 p-5 shadow-2xl backdrop-blur"
        >
          <p className="section-kicker mb-3 text-[10px]">Active Preview</p>
          <h2 className="font-display text-2xl uppercase tracking-[0.06em] text-white md:text-3xl">{current.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{current.caption}</p>
          <div className="mt-5 flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-4xl text-blue-200">{current.metric}</p>
              <p className="mt-1 text-sm text-slate-400">{current.metricLabel}</p>
            </div>
            <div className="grid h-24 w-28 grid-flow-col items-end gap-1" aria-hidden="true">
              {[48, 74, 58, 88, 68, 96].map((height, index) => (
                <motion.span
                  key={index}
                  className="rounded-t bg-[linear-gradient(180deg,#72f0ff,#9b5cff)]"
                  animate={shouldReduceMotion ? { height: `${height}%` } : { height: [`${height * 0.52}%`, `${height}%`, `${height * 0.68}%`] }}
                  transition={{ duration: 1.6, delay: index * 0.08, repeat: Infinity }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
