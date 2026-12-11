"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Building2,
  CheckCircle2,
  Headphones,
  PhoneIncoming,
  ShieldCheck,
} from "lucide-react";

const CALL_STEPS = [
  "Provider Call",
  "Caller Authenticated",
  "Real-Time Eligibility Verified (< 4 sec)",
];

const MINI_WAVEFORM = [0.4, 0.85, 0.55, 0.95, 0.65, 0.8, 0.45, 0.9, 0.55, 0.75];

export default function PartnershipEcosystem() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % CALL_STEPS.length);
    }, 2200);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-stone bg-canvas/90 p-5 shadow-inner sm:p-6">
      {/* Header label */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sage">
          <Activity className="h-3.5 w-3.5" />
          <span>3-Node Live Ecosystem</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-tint px-2.5 py-0.5 text-[11px] font-semibold text-sage">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
          </span>
          Production Active
        </span>
      </div>

      {/* 3-Node Animated Ecosystem Diagram */}
      <div className="relative py-2">
        {/* Animated SVG Connector Lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 120"
          className="pointer-events-none mx-auto hidden h-16 w-full sm:block"
        >
          {/* Left to Center */}
          <motion.path
            d="M 65 75 Q 130 18 200 45"
            fill="none"
            stroke="#2E6F65"
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          />
          {/* Center to Right */}
          <motion.path
            d="M 200 45 Q 270 18 335 75"
            fill="none"
            stroke="#D95D39"
            strokeOpacity="0.4"
            strokeWidth="2"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.25, ease: "easeOut" }}
          />
          {/* Pulsing Signal Particle 1 */}
          <motion.circle
            r="4"
            fill="#2E6F65"
            animate={{
              cx: [65, 130, 200],
              cy: [75, 28, 45],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          {/* Pulsing Signal Particle 2 */}
          <motion.circle
            r="4"
            fill="#D95D39"
            animate={{
              cx: [200, 270, 335],
              cy: [45, 28, 75],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2.2,
              delay: 0.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>

        {/* 3 Ecosystem Nodes */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {/* Node 1: QurHealth */}
          <motion.div
            whileHover={{ y: -2 }}
            className="rounded-xl border border-sage/30 bg-surface p-3.5 shadow-xs"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sage-tint text-sage">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <span className="text-xs font-bold text-espresso">
                QurHealth (Sheela)
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-taupe">
              Agentic Voice &amp; Workflow Orchestration
            </p>
          </motion.div>

          {/* Node 2: Caring One */}
          <motion.div
            whileHover={{ y: -2 }}
            className="rounded-xl border border-stone bg-surface p-3.5 shadow-xs"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-tint text-terracotta">
                <Headphones className="h-4 w-4" />
              </span>
              <span className="text-xs font-bold text-espresso">
                Caring One
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-taupe">
              Global Healthcare Contact Center Ops
            </p>
            <span className="mt-1 inline-block text-[10px] font-semibold text-sage">
              caring-one.com
            </span>
          </motion.div>

          {/* Node 3: Alterwood Health */}
          <motion.div
            whileHover={{ y: -2 }}
            className="rounded-xl border border-stone bg-surface p-3.5 shadow-xs"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sage-tint text-sage">
                <Building2 className="h-4 w-4" />
              </span>
              <span className="text-xs font-bold text-espresso">
                Alterwood Health
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-taupe">
              Medicare Advantage Eligibility Systems
            </p>
            <span className="mt-1 inline-block text-[10px] font-semibold text-sage">
              alterwoodadvantage.com
            </span>
          </motion.div>
        </div>
      </div>

      {/* Simulated Live Inbound Call Flow */}
      <div className="rounded-xl border border-stone bg-surface p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <PhoneIncoming className="h-3.5 w-3.5 text-terracotta" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-espresso">
              Live Inbound Call Flow
            </span>
          </div>

          {/* Animated Waveform Bars */}
          <div aria-hidden="true" className="flex h-4 items-center gap-0.5">
            {MINI_WAVEFORM.map((val, idx) => (
              <motion.span
                key={idx}
                animate={{ scaleY: [val * 0.4, val, val * 0.35] }}
                transition={{
                  duration: 0.7 + (idx % 3) * 0.15,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: idx * 0.05,
                }}
                style={{ originY: 0.5 }}
                className={`h-3.5 w-0.5 rounded-full ${
                  idx % 2 === 0 ? "bg-sage" : "bg-terracotta"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px]">
          {CALL_STEPS.map((step, idx) => {
            const isCurrent = idx === activeStep;
            const isDone = idx < activeStep;
            return (
              <React.Fragment key={step}>
                <span
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-semibold transition-colors ${
                    isCurrent
                      ? "bg-terracotta text-white"
                      : isDone
                        ? "bg-sage-tint text-sage"
                        : "bg-tint text-taupe"
                  }`}
                >
                  {isDone && <CheckCircle2 className="h-3 w-3" />}
                  <span>{step}</span>
                </span>
                {idx < CALL_STEPS.length - 1 && (
                  <span aria-hidden="true" className="text-taupe">
                    &rarr;
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
