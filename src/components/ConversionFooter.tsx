"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { QurHealthMark } from "@/components/Navbar";

interface ConversionFooterProps {
  onOpenDemo: (presetWorkflow?: string) => void;
}

export default function ConversionFooter({
  onOpenDemo,
}: ConversionFooterProps) {
  return (
    <footer id="footer" className="border-t border-stone bg-tint/60 pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bottom Conversion Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl bg-espresso px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16"
        >
          {/* Decorative Terracotta & Sage Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-terracotta/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-sage/30 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-sage-tint">
                <ShieldCheck className="h-3.5 w-3.5 text-terracotta" />
                <span>Deterministic Healthcare AI</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to Automate Healthcare Conversations—Safely?
              </h2>
              <p className="mt-3 text-base text-white/75">
                Deploy HIPAA-compliant voice and omnichannel workflows tailored
                to your clinical protocols and EHR stack.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenDemo()}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-terracotta px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-terracotta-hover active:scale-[0.98] sm:text-base"
            >
              <span>Contact for Demo</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* Multi-Column Corporate Footer */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-b border-stone pb-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <QurHealthMark />
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold text-espresso">
                  QurHealth
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-sage">
                  Sheela AI Platform
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-taupe">
              Sheela by QurHealth delivers human-like, deterministic agentic AI
              built exclusively for health plans, payers, ACOs, and care
              providers.
            </p>
            <div className="mt-5 inline-flex flex-wrap items-center gap-2 text-xs font-semibold text-sage">
              <span className="rounded-lg border border-sage/20 bg-sage-tint px-2.5 py-1">
                HIPAA
              </span>
              <span className="rounded-lg border border-sage/20 bg-sage-tint px-2.5 py-1">
                HITRUST
              </span>
              <span className="rounded-lg border border-sage/20 bg-sage-tint px-2.5 py-1">
                SOC 2 Type II
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-espresso">
              Sheela Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-taupe">
              <li>
                <a href="#capabilities" className="hover:text-terracotta">
                  Built for Healthcare
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-terracotta">
                  Knowledge Engine
                </a>
              </li>
              <li>
                <a href="#compliance" className="hover:text-terracotta">
                  Deterministic Guardrails
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-terracotta">
                  Voice &amp; Omnichannel
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-espresso">
              Solutions For
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-taupe">
              <li>
                <a href="#capabilities" className="hover:text-terracotta">
                  Health Plans &amp; Payers
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-terracotta">
                  Managed Care (MCOs)
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-terracotta">
                  ACOs &amp; Providers
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-terracotta">
                  Home Care Agencies
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-espresso">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-taupe">
              <li>
                <a href="#timeline" className="hover:text-terracotta">
                  Implementation
                </a>
              </li>
              <li>
                <a href="#compliance" className="hover:text-terracotta">
                  Trust &amp; Security
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDemo()}
                  className="cursor-pointer hover:text-terracotta"
                >
                  Request Demo
                </button>
              </li>
              <li>
                <a href="#footer" className="hover:text-terracotta">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-taupe sm:flex-row">
          <p>&copy; 2026 QurHealth, Inc. All rights reserved.</p>
          <p>
            Human-Centric Clinical Precision • Enterprise Healthcare AI
            Infrastructure
          </p>
        </div>
      </div>
    </footer>
  );
}
