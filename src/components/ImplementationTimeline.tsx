"use client";

import React from "react";
import { motion } from "framer-motion";
import { ClipboardCheck, GitMerge, TrendingUp } from "lucide-react";

const TIMELINE_STEPS = [
  {
    step: "01",
    title: "Tailor to Clinical Protocols",
    description:
      "Adapt workflows to your clinical guidelines, brand voice, and compliance rules with full human-in-the-loop approval before launch.",
    icon: ClipboardCheck,
    tag: "Week 1–2 • Clinical Sign-Off",
  },
  {
    step: "02",
    title: "Seamless EHR & IT Integration",
    description:
      "Connect bi-directionally with EHRs, scheduling platforms, and payer systems to pull and push structured data automatically.",
    icon: GitMerge,
    tag: "Week 3–4 • HL7 / FHIR & EDI",
  },
  {
    step: "03",
    title: "Pilot, Measure & Scale",
    description:
      "Deploy safely to an initial pilot population, track resolution and adherence metrics, and scale organization-wide.",
    icon: TrendingUp,
    tag: "Week 5+ • Enterprise Rollout",
  },
];

export default function ImplementationTimeline() {
  return (
    <section
      id="timeline"
      className="border-y border-stone bg-tint py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-stone bg-surface px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sage">
            Implementation &amp; Integration
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
            From Clinical Protocol to Live EHR Production in Weeks
          </h2>
          <p className="mt-4 text-base leading-relaxed text-taupe sm:text-lg">
            A structured, low-lift deployment model designed for healthcare IT,
            compliance, and clinical operations teams.
          </p>
        </motion.div>

        <div className="relative mt-14">
          {/* Connecting horizontal line on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-12 right-16 left-16 hidden h-0.5 bg-gradient-to-r from-sage/30 via-terracotta/40 to-sage/30 md:block"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {TIMELINE_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.12 }}
                  className="relative rounded-2xl border border-stone bg-surface p-7 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-tint text-sage">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-display text-2xl font-extrabold text-terracotta/90">
                      {item.step}
                    </span>
                  </div>

                  <div className="mt-4 inline-block rounded-md bg-tint px-2.5 py-1 text-[11px] font-semibold text-taupe">
                    {item.tag}
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-espresso">
                    {item.step}. {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-taupe">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
