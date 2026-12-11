"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  AudioWaveform,
  Brain,
  HeartPulse,
  Hospital,
  Languages,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Workflow,
} from "lucide-react";
import MedicalNetworkBackground from "@/components/MedicalNetworkBackground";

interface PlatformFeature {
  number: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  href?: string;
}

const PLATFORM_FEATURES: PlatformFeature[] = [
  {
    number: "01",
    title: "Built for Healthcare",
    description:
      "Purpose-built platform with healthcare-specific compliance, security, and workflow understanding.",
    icon: Hospital,
    href: "https://www.qurhealth.com/builtforhealthcare",
  },
  {
    number: "02",
    title: "Uses Existing Knowledge",
    description:
      "Convert existing SOPs and workflows into agentic AI without code.",
    icon: Brain,
    href: "https://www.qurhealth.com/usesexistingknowledge",
  },
  {
    number: "03",
    title: "Strict SOP's and Guardrails",
    description:
      "Expert-built deterministic engine to maintain reliable behaviors using AI guardrails.",
    icon: ShieldCheck,
    href: "https://www.qurhealth.com/deterministicengine",
  },
  {
    number: "04",
    title: "Custom and Reusable Skills",
    description:
      "Building custom AI skills through Dialogue and AI workflows.",
    icon: Workflow,
    href: "https://www.qurhealth.com/customworkflows",
  },
  {
    number: "05",
    title: "Clinical and Non-Clinical Ready",
    description: "Supporting both clinical and non-clinical workflows.",
    icon: Stethoscope,
    href: "https://www.qurhealth.com/clinicaland-non-clincialskills",
  },
  {
    number: "06",
    title: "Real World Voice Complexity",
    description:
      "Handling interruptions, side conversations, hold music, background noise.",
    icon: AudioWaveform,
    href: "https://www.qurhealth.com/voicecapabilities",
  },
  {
    number: "07",
    title: "Omni Channel Experience",
    description: "Deploy where humans use: Phone, SMS, Web, Text, Chat, App.",
    icon: Smartphone,
    href: "https://www.qurhealth.com/omnichannel",
  },
  {
    number: "08",
    title: "Multilingual",
    description: "Support for multiple languages to serve diverse populations.",
    icon: Languages,
  },
];

export default function AgenticPlatformSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="agentic-platform"
      aria-labelledby="agentic-platform-heading"
      className="relative isolate min-h-[500px] overflow-hidden bg-[#560b1b] py-20 sm:py-24 lg:py-32"
    >
      <MedicalNetworkBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-rose-100">
            The Sheela platform
          </span>
          <h2
            id="agentic-platform-heading"
            className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Sheela – The Agentic AI Platform for Administrative and Clinical
            Tasks
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-rose-100/80 sm:text-lg">
            Sheela orchestrates complex healthcare workflows using deterministic
            state machines, smart input handling, and real-time AI – ensuring
            reliability where healthcare cannot afford uncertainty.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {PLATFORM_FEATURES.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.number}
                initial={{
                  opacity: 0,
                  y: reducedMotion ? 0 : 22,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: reducedMotion ? 0 : index * 0.06,
                }}
                className="group flex min-h-[280px] flex-col rounded-2xl border border-white/40 bg-white/95 p-6 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/50 hover:bg-white hover:shadow-xl sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-tint text-sage transition-all duration-300 group-hover:scale-105 group-hover:bg-sage group-hover:text-white">
                    <Icon
                      className="h-6 w-6 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.8}
                    />
                  </div>
                  <span className="font-display text-xs font-bold tracking-[0.16em] text-stone">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-bold leading-snug text-espresso">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-taupe">
                  {feature.description}
                </p>

                {feature.href ? (
                  <a
                    href={feature.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-semibold text-terracotta transition-colors hover:text-terracotta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                ) : (
                  <div className="mt-auto flex items-center gap-2 pt-6 text-xs font-medium text-taupe">
                    <HeartPulse className="h-4 w-4 text-sage" strokeWidth={1.8} />
                    Built for broader access
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
