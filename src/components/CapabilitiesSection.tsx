"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  FileCheck2,
  HeartPulse,
  PhoneCall,
} from "lucide-react";
import type { WorkflowScenarioId } from "@/data/sheelaData";

interface CapabilitiesSectionProps {
  onPreviewWorkflow: (scenarioId: WorkflowScenarioId) => void;
}

const CAPABILITIES: {
  id: WorkflowScenarioId;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  bullets: string[];
}[] = [
  {
    id: "benefits",
    title: "Benefits & Coverage Intelligence",
    description:
      "Explains plan details, verifies deductibles and out-of-pocket costs, and handles claims and prior authorization status inquiries.",
    icon: FileCheck2,
    bullets: [
      "Real-time deductible & OOP accumulator checks",
      "Claims & prior authorization status lookup",
      "Clear, member-friendly plan benefit explanations",
    ],
  },
  {
    id: "eligibility",
    title: "Pre-Visit Eligibility & Provider Hotline",
    description:
      "Automates coverage verification prior to appointments and powers a 24/7 provider hotline for authorization and claim data.",
    icon: PhoneCall,
    bullets: [
      "Automated pre-visit EDI 270/271 verification",
      "Zero-hold 24/7 AI provider support hotline",
      "Direct structured write-back to EHR workqueues",
    ],
  },
  {
    id: "post-discharge",
    title: "Automated Patient Follow-Ups",
    description:
      "Conducts post-discharge check-ins to verify medication understanding, monitor chronic care symptoms, and escalate urgent clinical concerns.",
    icon: HeartPulse,
    bullets: [
      "Post-discharge medication adherence verification",
      "Chronic care symptom & vitals check-ins",
      "Deterministic red-flag clinical nurse escalation",
    ],
  },
];

export default function CapabilitiesSection({
  onPreviewWorkflow,
}: CapabilitiesSectionProps) {
  return (
    <section id="capabilities" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sage">
            Core Capabilities
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
            Purpose-Built Conversational AI for Clinical &amp; Operational
            Excellence
          </h2>
          <p className="mt-4 text-base leading-relaxed text-taupe sm:text-lg">
            Every Sheela workflow is grounded in deterministic healthcare rules,
            live payer/provider integrations, and empathetic human-like speech.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {CAPABILITIES.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="group flex flex-col justify-between rounded-2xl border border-stone bg-surface p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sage/35 hover:shadow-lg"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-tint text-sage transition-colors group-hover:bg-sage group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-espresso">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-taupe">
                    {card.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-stone/80 pt-5">
                    {card.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-espresso"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onPreviewWorkflow(card.id)}
                    className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-terracotta transition-colors hover:text-terracotta-hover"
                  >
                    <span>Preview Workflow</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
