"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AudioWaveform,
  BrainCircuit,
  Network,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

const QurHealthNetwork3D = dynamic(
  () => import("@/components/QurHealthNetwork3D"),
  {
    ssr: false,
    loading: () => (
      <div className="relative flex h-full w-full items-center justify-center">
        <div className="h-56 w-56 rounded-full bg-sage/15 blur-3xl" />
        <div className="absolute h-44 w-44 rounded-full border border-sage/35 bg-sage/10" />
        <div className="absolute h-56 w-56 rounded-full border border-dashed border-terracotta/25" />
      </div>
    ),
  }
);

const FEATURES = [
  {
    title: "Healthcare-First Design",
    description:
      "Built specifically for real-world healthcare workflows—not generic chatbots.",
    icon: Stethoscope,
  },
  {
    title: "Deterministic AI Engine",
    description: "Predictable, auditable, repeatable interactions.",
    icon: BrainCircuit,
  },
  {
    title: "Human-Like Voice & Machine-Level Reliability",
    description: "Natural conversations without hallucinations.",
    icon: AudioWaveform,
  },
  {
    title: "Omni-Channel Engagement",
    description: "Phone, SMS, Chat, Web, and Mobile.",
    icon: Network,
  },
  {
    title: "Compliance Built In",
    description: "HIPAA, HITRUST-ready architecture from day one.",
    icon: ShieldCheck,
  },
] as const;

const IMAGE_HUMAN =
  "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1400&q=85";
const IMAGE_AI =
  "https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?auto=format&fit=crop&w=1400&q=85";

export default function AboutSection() {
  const [activeFeature, setActiveFeature] = useState(0);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-y border-stone/70 bg-surface py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
            >
              <span className="inline-flex items-center rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sage">
                About Our Company
              </span>
              <h2
                id="about-heading"
                className="mt-5 max-w-xl font-display text-3xl font-bold leading-[1.12] tracking-tight text-espresso sm:text-4xl lg:text-[2.8rem]"
              >
                Why Healthcare Organizations Choose QurHealth?
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-taupe sm:text-lg">
                Healthcare-first AI solutions designed for real-world workflows,
                reliable engagement, and compliant patient interactions.
              </p>
            </motion.div>

            <div className="relative mt-10 grid grid-cols-[1.18fr_0.82fr] items-end gap-3 sm:mt-12 sm:gap-5">
              <motion.div
                initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="relative aspect-[0.82] overflow-hidden rounded-2xl bg-tint shadow-sm sm:aspect-[0.88]"
              >
                <Image
                  src={IMAGE_HUMAN}
                  alt="Doctor having a warm consultation with a patient in a modern clinic"
                  fill
                  sizes="(max-width: 640px) 62vw, (max-width: 1024px) 40vw, 28vw"
                  className="object-cover"
                  quality={82}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-espresso shadow-sm backdrop-blur-sm">
                  Human-centric care
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: reducedMotion ? 0 : 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative mb-7 aspect-[0.78] overflow-hidden rounded-2xl border-8 border-surface bg-tint shadow-lg sm:mb-10 sm:aspect-[0.75]"
              >
                <Image
                  src={IMAGE_AI}
                  alt="Healthcare professionals reviewing a digital patient workflow on a tablet"
                  fill
                  sizes="(max-width: 640px) 38vw, (max-width: 1024px) 27vw, 20vw"
                  className="object-cover"
                  quality={82}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sage/35 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 rounded-lg bg-espresso/75 px-2.5 py-2 text-center text-[10px] font-semibold uppercase leading-tight tracking-wider text-white backdrop-blur-sm">
                  Intelligent workflows
                </span>
              </motion.div>
            </div>
          </div>

          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65 }}
              className="relative h-[21rem] overflow-hidden rounded-3xl border border-stone bg-canvas shadow-[0_18px_60px_-35px_rgba(28,25,23,0.42)] sm:h-[27rem]"
              role="img"
              aria-label="Interactive visualization of the QurHealth Intelligent Healthcare Network"
            >
              <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-sage/15 bg-white/75 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-sage backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-terracotta shadow-[0_0_0_4px_rgba(217,93,57,0.12)]" />
                Intelligent healthcare network
              </div>
              <QurHealthNetwork3D
                activeNode={activeFeature}
                reducedMotion={Boolean(reducedMotion)}
                onNodeHover={(node) => setActiveFeature(node ?? 0)}
              />
              <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <p className="max-w-[13rem] text-xs leading-relaxed text-taupe">
                  Five strengths, connected around one dependable clinical core.
                </p>
                <span className="hidden rounded-full bg-sage-tint px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-sage sm:inline-flex">
                  QurHealth AI
                </span>
              </div>
            </motion.div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                const isActive = activeFeature === index;

                return (
                  <motion.article
                    key={feature.title}
                    initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.42,
                      delay: reducedMotion ? 0 : index * 0.06,
                    }}
                    tabIndex={0}
                    onMouseEnter={() => setActiveFeature(index)}
                    onMouseLeave={() => setActiveFeature(0)}
                    onFocus={() => setActiveFeature(index)}
                    onBlur={() => setActiveFeature(0)}
                    className={`group rounded-2xl border p-4 transition-all duration-300 sm:p-5 ${
                      isActive
                        ? "border-sage/40 bg-sage-tint/55 shadow-sm"
                        : "border-stone bg-surface hover:-translate-y-0.5 hover:border-sage/25 hover:shadow-sm"
                    } ${index === FEATURES.length - 1 ? "sm:col-span-2" : ""}`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                          isActive
                            ? "bg-sage text-white"
                            : "bg-sage-tint text-sage group-hover:bg-sage group-hover:text-white"
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-bold leading-snug text-espresso">
                          {feature.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-5 text-taupe">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
            <p className="mt-4 text-[11px] leading-5 text-taupe">
              Compliance language describes an architecture readiness posture,
              not independently verified certification.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
