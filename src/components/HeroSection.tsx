"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Mic,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  WORKFLOW_SCENARIOS,
  type WorkflowScenarioId,
} from "@/data/sheelaData";

const SheelaCore3D = dynamic(() => import("@/components/SheelaCore3D"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="h-48 w-48 animate-pulse rounded-full bg-sage/15 blur-xl" />
    </div>
  ),
});

interface HeroSectionProps {
  activeScenario: WorkflowScenarioId;
  onSelectScenario: (id: WorkflowScenarioId) => void;
  onOpenDemo: (presetWorkflow?: string) => void;
}

const WAVEFORM_BARS = [
  0.35, 0.72, 0.48, 0.92, 0.6, 0.85, 0.4, 0.95, 0.65, 0.5, 0.82, 0.45, 0.75,
  0.55, 0.88, 0.42, 0.68, 0.52,
];

export default function HeroSection({
  activeScenario,
  onSelectScenario,
  onOpenDemo,
}: HeroSectionProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [visibleCount, setVisibleCount] = useState(1);
  const [prevScenario, setPrevScenario] = useState(activeScenario);
  const [coreHovered, setCoreHovered] = useState(false);

  if (prevScenario !== activeScenario) {
    setPrevScenario(activeScenario);
    setVisibleCount(1);
    setIsPlaying(true);
  }

  const scenario =
    WORKFLOW_SCENARIOS.find((s) => s.id === activeScenario) ??
    WORKFLOW_SCENARIOS[0];

  useEffect(() => {
    if (!isPlaying) return;
    if (visibleCount >= scenario.messages.length) return;

    const timer = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 1, scenario.messages.length));
    }, 1700);

    return () => window.clearTimeout(timer);
  }, [isPlaying, visibleCount, scenario.messages.length]);

  const handleReplay = () => {
    setVisibleCount(1);
    setIsPlaying(true);
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-sage/20 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] text-sage shadow-sm backdrop-blur-sm sm:text-[0.8rem]">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>Agentic AI for Healthcare Workflow Automation</span>
          </div>

          <h1 className="mt-6 max-w-2xl font-display text-4xl font-extrabold tracking-tight text-espresso sm:text-5xl lg:text-[3.7rem] lg:leading-[1.04]">
            Meet Sheela:
            <span className="block text-sage">Human-Like Conversations</span>
            Built for Healthcare
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-taupe sm:text-lg">
            Reliable, HIPAA-compliant, and deterministic voice and omnichannel
            AI designed for health plans, payers, and care providers.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenDemo()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-terracotta px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-16px_rgba(217,93,57,0.85)] transition-all hover:-translate-y-0.5 hover:bg-terracotta-hover hover:shadow-[0_18px_34px_-16px_rgba(217,93,57,0.8)] active:translate-y-0 sm:text-base"
            >
              <span>Request Demo</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="#capabilities"
              className="inline-flex items-center gap-2 rounded-xl border border-stone bg-white/80 px-6 py-3.5 text-sm font-semibold text-espresso shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-sage/30 hover:bg-white sm:text-base"
            >
              <span>Explore Workflows</span>
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-1 gap-3 border-t border-stone/80 pt-6 sm:grid-cols-3">
            {[
              { label: "HIPAA-ready", sub: "Healthcare workflows" },
              { label: "Deterministic AI", sub: "Predictable outcomes" },
              { label: "Omnichannel", sub: "Voice, SMS, chat, web" },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-tint text-sage">
                  <ShieldCheck className="h-3 w-3" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-espresso">{item.label}</div>
                  <div className="text-[11px] leading-4 text-taupe">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Layered 3D Core + Floating Live Conversation Card */}
        <motion.div
          id="live-preview"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          onMouseEnter={() => setCoreHovered(true)}
          onMouseLeave={() => setCoreHovered(false)}
          className="relative lg:col-span-6"
        >
          {/* 3D Canvas Backdrop Layer */}
          <div className="relative mx-auto h-[430px] w-full max-w-[590px] sm:h-[500px]">
            <div className="absolute inset-x-0 top-0 z-0 mx-auto h-[360px] w-full max-w-[560px] sm:h-[430px]">
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(46,111,101,0.10),rgba(250,248,245,0)_68%)]" />
              <SheelaCore3D
                activeScenario={activeScenario}
                isHovered={coreHovered}
              />
            </div>

            {/* Orbital Node Labels */}
            <div className="pointer-events-none absolute top-6 left-2 z-10 hidden items-center gap-1.5 rounded-full border border-white/70 bg-white/72 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-sage shadow-sm backdrop-blur-md sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" />
              Eligibility
            </div>
            <div className="pointer-events-none absolute top-8 right-2 z-10 hidden items-center gap-1.5 rounded-full border border-white/70 bg-white/72 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-terracotta shadow-sm backdrop-blur-md sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
              Benefits
            </div>
            <div className="pointer-events-none absolute bottom-[11.5rem] right-4 z-10 hidden items-center gap-1.5 rounded-full border border-white/70 bg-white/72 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-espresso shadow-sm backdrop-blur-md sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" />
              Patient Follow-Ups
            </div>

            {/* Floating Glassmorphic Interactive Live Conversation Card */}
            <div className="relative z-20 flex h-full flex-col justify-end">
              <div className="rounded-2xl border border-white/70 bg-surface/90 p-4 shadow-[0_24px_70px_-30px_rgba(28,25,23,0.45)] backdrop-blur-xl sm:p-5">
                {/* Scenario Tabs */}
                <div
                  role="tablist"
                  aria-label="Live Sheela AI Workflow Scenarios"
                  className="grid grid-cols-1 gap-1.5 rounded-xl bg-tint/90 p-1 sm:grid-cols-3"
                >
                  {WORKFLOW_SCENARIOS.map((item) => {
                    const isActive = item.id === activeScenario;
                    return (
                      <button
                        key={item.id}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        onClick={() => onSelectScenario(item.id)}
                        className={`cursor-pointer rounded-lg px-2.5 py-2 text-left text-xs font-semibold transition-all ${
                          isActive
                            ? "bg-surface text-espresso shadow-xs"
                            : "text-taupe hover:text-espresso"
                        }`}
                      >
                        <span className="block truncate">{item.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Voice Status & Waveform */}
                <div className="mt-3.5 flex items-center justify-between gap-3 rounded-xl border border-stone/80 bg-canvas/80 px-3.5 py-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sage-tint text-sage">
                      <Mic className="h-4 w-4" />
                      {isPlaying && (
                        <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 animate-ping rounded-full bg-terracotta/70" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-espresso">
                        {scenario.channel}
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-sage">
                        <CheckCircle2 className="h-3 w-3 shrink-0" />
                        <span className="truncate">
                          {scenario.guardrailStatus}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Animated Voice Waveform */}
                  <div
                    aria-hidden="true"
                    className="hidden h-7 items-center gap-0.5 sm:flex"
                  >
                    {WAVEFORM_BARS.map((height, idx) => (
                      <motion.span
                        key={`${scenario.id}-bar-${idx}`}
                        animate={
                          isPlaying
                            ? {
                                scaleY: [height * 0.45, height, height * 0.35],
                              }
                            : { scaleY: 0.3 }
                        }
                        transition={
                          isPlaying
                            ? {
                                duration: 0.75 + (idx % 4) * 0.14,
                                repeat: Infinity,
                                repeatType: "reverse",
                                ease: "easeInOut",
                                delay: idx * 0.04,
                              }
                            : { duration: 0.2 }
                        }
                        style={{ originY: 0.5 }}
                        className={`h-6 w-1 rounded-full ${
                          idx % 3 === 0 ? "bg-terracotta" : "bg-sage"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Playback Controls */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      aria-label={isPlaying ? "Pause simulation" : "Play simulation"}
                      onClick={() => setIsPlaying((p) => !p)}
                      className="cursor-pointer rounded-lg border border-stone bg-surface p-1.5 text-espresso transition-colors hover:bg-tint"
                    >
                      {isPlaying ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label="Replay conversation"
                      onClick={handleReplay}
                      className="cursor-pointer rounded-lg border border-stone bg-surface p-1.5 text-taupe transition-colors hover:bg-tint hover:text-espresso"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Transcript Feed */}
                <div className="mt-3 max-h-[198px] space-y-2.5 overflow-y-auto pr-1">
                  <AnimatePresence mode="popLayout">
                    {scenario.messages
                      .slice(0, visibleCount)
                      .map((msg) => {
                        const isAI = msg.role === "ai";
                        return (
                          <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.28 }}
                            className={`rounded-xl p-3 text-xs leading-relaxed ${
                              isAI
                                ? "border border-sage/20 bg-sage-tint/70 text-espresso"
                                : "border border-stone bg-canvas text-taupe"
                            }`}
                          >
                            <div className="mb-1 flex items-center justify-between gap-2">
                              <span
                                className={`font-semibold ${
                                  isAI ? "text-sage" : "text-espresso"
                                }`}
                              >
                                {msg.speaker}
                              </span>
                              <span className="text-[10px] font-medium text-taupe">
                                {msg.timestamp}
                              </span>
                            </div>
                            <p>{msg.text}</p>
                            {msg.verifiedTag && (
                              <div className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-surface/90 px-2 py-0.5 text-[10px] font-semibold text-sage">
                                <CheckCircle2 className="h-3 w-3" />
                                <span>{msg.verifiedTag}</span>
                              </div>
                            )}
                          </motion.div>
                        );
                      })}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
