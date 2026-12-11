"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FileSearch,
  LockKeyhole,
  ShieldAlert,
  ShieldCheck,
  Verified,
} from "lucide-react";

const COMPLIANCE_BADGES = [
  {
    title: "HIPAA Compliant",
    subtitle: "End-to-end PHI protection",
    icon: ShieldCheck,
  },
  {
    title: "HITRUST Certified",
    subtitle: "Validated security framework",
    icon: Verified,
  },
  {
    title: "SOC 2 Type II Certified",
    subtitle: "Audited operational controls",
    icon: ShieldAlert,
  },
  {
    title: "Auditable Workflows",
    subtitle: "Deterministic, traceable AI paths",
    icon: FileSearch,
  },
  {
    title: "Enterprise Data Handling",
    subtitle: "Zero-retention & encrypted pipelines",
    icon: LockKeyhole,
  },
];

export default function ComplianceSection() {
  return (
    <section id="compliance" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sage">
            Security &amp; Governance
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
            Built for Healthcare Trust &amp; Compliance
          </h2>
          <p className="mt-4 text-base leading-relaxed text-taupe sm:text-lg">
            Engineered on proven enterprise healthcare data infrastructure with
            privacy, deterministic guardrails, and auditability at the core.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {COMPLIANCE_BADGES.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="flex flex-col items-start rounded-2xl border border-stone bg-surface p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sage/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sage-tint text-sage">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-base font-bold text-espresso">
                  {badge.title}
                </h3>
                <p className="mt-1.5 text-sm leading-snug text-taupe">
                  {badge.subtitle}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
