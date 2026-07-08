"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

import { projects } from "@/lib/portfolio-data";

export function ProjectLab() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const shouldReduceMotion = useReducedMotion();
  const project = projects[active];

  const animatePipeline = playing && !shouldReduceMotion;

  return (
    <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
      <div className="grid gap-3 lg:content-start">
        {projects.map((item, index) => (
          <button
            key={item.title}
            type="button"
            data-cursor="interactive"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className="group text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/70"
          >
            <span
              className={`glass-panel block rounded-[22px] p-5 transition ${
                active === index ? "border-blue-200/36 bg-blue-300/8 shadow-[0_0_36px_rgba(74,168,255,0.12)]" : "group-hover:translate-x-1"
              }`}
            >
              <span className="section-kicker text-[10px]">{item.category}</span>
              <span className="mt-2 block font-display text-xl uppercase tracking-[0.06em] text-white">{item.title}</span>
              <span className="mt-4 flex items-end justify-between gap-4">
                <span className="text-sm text-slate-400">{item.mainMetricLabel}</span>
                <span className="font-display text-3xl text-blue-200">{item.mainMetric}</span>
              </span>
            </span>
          </button>
        ))}
      </div>

      <motion.article
        key={project.title}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32 }}
        className="glass-panel overflow-hidden rounded-[28px]"
      >
        <div className="project-screen relative border-b border-white/8 p-5 md:p-7">
          <div className="mb-6 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div className="max-w-2xl">
              <p className="section-kicker text-[10px]">{project.category}</p>
              <h3 className="mt-2 font-display text-2xl uppercase tracking-[0.06em] text-white md:text-3xl">{project.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 md:text-base">
                <span className="font-semibold text-blue-100">Problem:</span> {project.problem}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 md:text-base">
                <span className="font-semibold text-blue-100">Solution:</span> {project.solution}
              </p>
            </div>
            <button
              type="button"
              data-cursor="interactive"
              onClick={() => setPlaying((value) => !value)}
              className="w-fit rounded-full border border-white/12 bg-white/6 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-100 transition hover:border-blue-200/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/70"
              aria-label={playing ? "Pause project pipeline animation" : "Play project pipeline animation"}
            >
              {playing ? "Pause" : "Play"}
            </button>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[22px] border border-white/10 bg-slate-950/50 p-4">
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="font-display text-xs uppercase tracking-[0.2em] text-slate-300">Model workflow</p>
                <span className="rounded-full border border-blue-300/20 bg-blue-300/8 px-3 py-1 text-xs text-blue-100">case study view</span>
              </div>
              <div className="grid gap-3">
                {project.pipeline.map((step, index) => (
                  <motion.div
                    key={step}
                    className="relative flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.035] p-3"
                    animate={animatePipeline ? { x: [0, 6, 0], borderColor: ["rgba(255,255,255,0.08)", "rgba(114,240,255,0.36)", "rgba(255,255,255,0.08)"] } : undefined}
                    transition={{ duration: 1.9, delay: index * 0.2, repeat: Infinity }}
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-300/12 font-display text-xs text-blue-200">
                      0{index + 1}
                    </span>
                    <span className="text-sm text-slate-200 md:text-base">{step}</span>
                    <span className="ml-auto h-2 w-20 overflow-hidden rounded-full bg-white/8 sm:w-28" aria-hidden="true">
                      <motion.span
                        className="block h-full rounded-full bg-[linear-gradient(90deg,#9b5cff,#4aa8ff,#72f0ff)]"
                        animate={animatePipeline ? { width: ["18%", "100%", "52%"] } : { width: "72%" }}
                        transition={{ duration: 2.2, delay: index * 0.15, repeat: Infinity }}
                      />
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[22px] border border-blue-200/18 bg-blue-300/8 p-5">
                <p className="text-sm uppercase tracking-[0.18em] text-blue-100">Main result</p>
                <p className="mt-3 font-display text-5xl text-white">{project.mainMetric}</p>
                <p className="mt-2 text-slate-300">{project.mainMetricLabel}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                {project.metrics.map((metric, index) => (
                  <motion.p
                    key={metric}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.08 }}
                    className="rounded-2xl border border-white/8 bg-slate-950/42 p-4 text-sm leading-relaxed text-slate-300"
                  >
                    {metric}
                  </motion.p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 p-5 md:p-7">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-300">
                {item}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={project.links.caseStudy} data-cursor="interactive" className="rounded-full border border-blue-300/30 bg-blue-300/10 px-4 py-2 text-sm font-semibold text-blue-100 transition hover:border-blue-200/70 hover:bg-blue-300/16 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/70">
              Case Study
            </Link>
            <Link href={project.links.github} data-cursor="interactive" className="rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-purple-300/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/70">
              GitHub
            </Link>
            <Link href={project.links.demo} data-cursor="interactive" className="rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-purple-300/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/70">
              Demo
            </Link>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
