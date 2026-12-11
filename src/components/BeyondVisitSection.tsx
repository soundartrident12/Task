"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  HeartHandshake,
  Mic,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import type { VoiceState } from "@/components/VoiceAssistant3D";

const VoiceAssistant3D = dynamic(
  () => import("@/components/VoiceAssistant3D"),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="flex h-full w-full items-center justify-center"
      >
        <div className="h-52 w-52 animate-pulse rounded-full bg-sage/15 blur-xl" />
      </div>
    ),
  }
);

interface BeyondVisitSectionProps {
  onOpenDemo: (presetWorkflow?: string) => void;
}

const CHECKLIST_ITEMS = [
  "Automate patient follow-ups without increasing staff workload",
  "Maintain continuous communication beyond appointments",
  "Identify patient needs through natural voice interactions",
  "Support better care coordination at scale",
];

type VoiceModeId = "post-discharge" | "medication" | "symptom-triage";

interface VoiceModeScenario {
  id: VoiceModeId;
  label: string;
  messages: {
    id: string;
    speaker: string;
    role: "ai" | "patient";
    text: string;
  }[];
}

const VOICE_MODES: VoiceModeScenario[] = [
  {
    id: "post-discharge",
    label: "48-Hr Post-Discharge",
    messages: [
      {
        id: "pd-1",
        speaker: "Sheela AI (Voice)",
        role: "ai",
        text: "Hi Elena, calling to check in 48 hours after your discharge. Are you feeling comfortable with your new medication schedule?",
      },
      {
        id: "pd-2",
        speaker: "Patient (Voice)",
        role: "patient",
        text: "Yes, I started the morning dose today, though I wanted to ask if I should take it with food.",
      },
      {
        id: "pd-3",
        speaker: "Sheela AI (Voice)",
        role: "ai",
        text: "Great question—yes, taking it with breakfast helps prevent stomach upset. I've logged your check-in and notified your care nurse.",
      },
    ],
  },
  {
    id: "medication",
    label: "Medication Check-In",
    messages: [
      {
        id: "med-1",
        speaker: "Sheela AI (Voice)",
        role: "ai",
        text: "Hello Robert, this is Sheela checking on your blood pressure refill. Were you able to pick up your prescription from Oakridge Pharmacy?",
      },
      {
        id: "med-2",
        speaker: "Patient (Voice)",
        role: "patient",
        text: "Not yet—I wasn't sure if my copay changed for the 90-day supply.",
      },
      {
        id: "med-3",
        speaker: "Sheela AI (Voice)",
        role: "ai",
        text: "Your 90-day generic refill is $0 copay under your plan. I've confirmed it's ready for pickup and sent the address via SMS.",
      },
    ],
  },
  {
    id: "symptom-triage",
    label: "Symptom Triage",
    messages: [
      {
        id: "sym-1",
        speaker: "Sheela AI (Voice)",
        role: "ai",
        text: "Hi Maria, checking in on your recovery today. Have you experienced any shortness of breath or unusual swelling since yesterday?",
      },
      {
        id: "sym-2",
        speaker: "Patient (Voice)",
        role: "patient",
        text: "A little ankle swelling this morning when I stood up.",
      },
      {
        id: "sym-3",
        speaker: "Sheela AI (Voice)",
        role: "ai",
        text: "Thank you for sharing that. I'm flagging this for an immediate nurse callback within 15 minutes and updating your chart now.",
      },
    ],
  },
];

const WAVEFORM_24_BARS = [
  0.35, 0.72, 0.48, 0.92, 0.6, 0.85, 0.4, 0.95, 0.65, 0.5, 0.82, 0.45,
  0.75, 0.55, 0.88, 0.42, 0.68, 0.52, 0.9, 0.62, 0.78, 0.44, 0.84, 0.5,
];

export default function BeyondVisitSection({
  onOpenDemo,
}: BeyondVisitSectionProps) {
  const [activeModeId, setActiveModeId] =
    useState<VoiceModeId>("post-discharge");
  const [visibleCount, setVisibleCount] = useState(1);
  const [prevModeId, setPrevModeId] = useState<VoiceModeId>("post-discharge");
  const [isHovered, setIsHovered] = useState(false);

  if (prevModeId !== activeModeId) {
    setPrevModeId(activeModeId);
    setVisibleCount(1);
  }

  const activeScenario =
    VOICE_MODES.find((m) => m.id === activeModeId) ?? VOICE_MODES[0];

  // Progressively reveal voice transcript bubbles
  useEffect(() => {
    if (visibleCount >= activeScenario.messages.length) return;
    const timer = window.setTimeout(() => {
      setVisibleCount((prev) =>
        Math.min(prev + 1, activeScenario.messages.length)
      );
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [visibleCount, activeScenario.messages.length]);

  const currentLastMessage =
    activeScenario.messages[
      Math.max(0, Math.min(visibleCount - 1, activeScenario.messages.length - 1))
    ];
  const voiceState: VoiceState =
    currentLastMessage?.role === "patient" ? "listening" : "speaking";

  const handleReplayVoiceCall = () => {
    setVisibleCount(1);
  };

  return (
    <section id="beyond-visit" className="bg-canvas py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-stone bg-tint p-6 shadow-sm sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Copy & Animated Checklist */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-sage-tint px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sage sm:text-sm">
                <HeartHandshake className="h-3.5 w-3.5 shrink-0" />
                <span>Continuous Patient Engagement</span>
              </div>

              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl lg:leading-[1.15]">
                Healthcare That Continues Beyond The Visit
              </h2>

              <p className="mt-4 text-base leading-relaxed text-taupe sm:text-lg">
                Patients need support between appointments. Sheela by QurHealth
                helps healthcare teams stay connected through intelligent voice
                conversations, automated follow-ups, and proactive patient
                engagement.
              </p>

              {/* Staggered Animated Checklist */}
              <ul className="mt-8 space-y-4">
                {CHECKLIST_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.42, delay: idx * 0.09 }}
                    className="flex items-start gap-3"
                  >
                    <motion.span
                      initial={{ scale: 0.6 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 20,
                        delay: idx * 0.09 + 0.08,
                      }}
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage text-white shadow-xs"
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </motion.span>
                    <span className="text-sm font-medium leading-relaxed text-espresso sm:text-base">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => onOpenDemo("Automated Patient Follow-Ups")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-terracotta px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta-hover hover:shadow-md active:scale-[0.98] sm:text-base"
                >
                  <span>See Post-Visit Workflows</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>

            {/* Right Column: 3D Acoustic Orb + Highly Animated AI Voice Assistant Console */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative flex min-h-[520px] flex-col justify-center lg:col-span-7"
            >
              {/* Layer 1: Interactive 3D Acoustic Voice Core */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 z-0 opacity-85"
              >
                <VoiceAssistant3D
                  voiceState={voiceState}
                  isHovered={isHovered}
                />
              </div>

              {/* Floating Top-Right Micro-Badge */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-30 mb-3 ml-auto inline-flex items-center gap-1.5 rounded-full border border-stone bg-surface/95 px-3.5 py-1.5 text-xs font-semibold text-espresso shadow-md backdrop-blur-md"
              >
                <Sparkles className="h-3.5 w-3.5 text-terracotta" />
                <span>Natural Speech &amp; Interruptions Supported</span>
              </motion.div>

              {/* Layer 2 & 3: Live Voice Assistant Console */}
              <div className="relative z-20 rounded-2xl border border-stone bg-surface/90 p-5 shadow-xl backdrop-blur-md sm:p-6">
                {/* Layer 2 Header: Pulsing Voice Avatar + Live Status Pill */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    {/* Concentric Sonar Ripple Rings */}
                    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                      <motion.span
                        animate={{ scale: [1, 1.5, 1.8], opacity: [0.6, 0.2, 0] }}
                        transition={{
                          duration: 2.0,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                        className={`absolute inset-0 rounded-full ${
                          voiceState === "speaking"
                            ? "bg-terracotta/40"
                            : "bg-sage/40"
                        }`}
                      />
                      <motion.span
                        animate={{ scale: [1, 1.4, 1.65], opacity: [0.5, 0.15, 0] }}
                        transition={{
                          duration: 2.0,
                          delay: 0.65,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                        className={`absolute inset-0 rounded-full ${
                          voiceState === "speaking"
                            ? "bg-terracotta/30"
                            : "bg-sage/30"
                        }`}
                      />
                      <span
                        className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full text-white shadow-sm transition-colors duration-300 ${
                          voiceState === "speaking" ? "bg-terracotta" : "bg-sage"
                        }`}
                      >
                        <Mic className="h-5 w-5" />
                      </span>
                    </div>

                    <div>
                      <div className="font-display text-sm font-bold text-espresso sm:text-base">
                        Sheela Voice AI Console
                      </div>
                      {/* Live Status Pill */}
                      <div
                        className={`mt-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors duration-300 ${
                          voiceState === "speaking"
                            ? "bg-terracotta/15 text-terracotta shadow-[0_0_12px_rgba(217,93,57,0.22)]"
                            : "bg-sage-tint text-sage shadow-[0_0_12px_rgba(46,111,101,0.22)]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 animate-pulse rounded-full ${
                            voiceState === "speaking"
                              ? "bg-terracotta"
                              : "bg-sage"
                          }`}
                        />
                        <span>
                          {voiceState === "speaking"
                            ? "Sheela Speaking..."
                            : "Listening to Patient..."}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Replay Voice Call Button */}
                  <button
                    type="button"
                    onClick={handleReplayVoiceCall}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-stone bg-canvas px-3 py-2 text-xs font-semibold text-espresso transition-colors hover:bg-tint active:scale-[0.98]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-terracotta" />
                    <span>Replay Voice Call</span>
                  </button>
                </div>

                {/* 24-Bar Real-Time Voice Waveform */}
                <div
                  aria-hidden="true"
                  className="mt-4 flex h-11 items-center justify-between gap-1 rounded-xl border border-stone/80 bg-canvas/85 px-4"
                >
                  {WAVEFORM_24_BARS.map((height, idx) => (
                    <motion.span
                      key={`${activeModeId}-wf-${idx}`}
                      animate={{
                        scaleY:
                          voiceState === "speaking"
                            ? [height * 0.35, height, height * 0.25]
                            : [height * 0.2, height * 0.55, height * 0.2],
                      }}
                      transition={{
                        duration: 0.6 + (idx % 5) * 0.12,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                        delay: idx * 0.03,
                      }}
                      style={{ originY: 0.5 }}
                      className={`h-7 w-1 rounded-full transition-colors ${
                        voiceState === "speaking"
                          ? idx % 3 === 0
                            ? "bg-terracotta"
                            : "bg-sage"
                          : "bg-sage/75"
                      }`}
                    />
                  ))}
                </div>

                {/* Interactive Scenario Switcher */}
                <div
                  role="tablist"
                  aria-label="Voice Call Scenario Switcher"
                  className="mt-4 grid grid-cols-1 gap-1.5 rounded-xl bg-tint p-1 sm:grid-cols-3"
                >
                  {VOICE_MODES.map((mode) => {
                    const isActive = mode.id === activeModeId;
                    return (
                      <button
                        key={mode.id}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        onClick={() => setActiveModeId(mode.id)}
                        className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
                          isActive
                            ? "bg-surface text-espresso shadow-xs"
                            : "text-taupe hover:text-espresso"
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>

                {/* Layer 3: Animated Conversational Voice Transcript */}
                <div className="mt-4 min-h-[190px] space-y-2.5">
                  <AnimatePresence mode="popLayout">
                    {activeScenario.messages
                      .slice(0, visibleCount)
                      .map((msg) => {
                        const isAI = msg.role === "ai";
                        return (
                          <motion.div
                            key={msg.id}
                            layout
                            initial={{ opacity: 0, y: 12, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 24,
                            }}
                            className={`rounded-xl p-3 text-xs leading-relaxed sm:text-[13px] ${
                              isAI
                                ? "border border-sage/20 bg-sage-tint/75 text-espresso"
                                : "ml-6 border border-stone bg-canvas text-taupe"
                            }`}
                          >
                            <div
                              className={`mb-0.5 text-[11px] font-bold ${
                                isAI ? "text-sage" : "text-espresso"
                              }`}
                            >
                              {msg.speaker}
                            </div>
                            <p>{msg.text}</p>
                          </motion.div>
                        );
                      })}
                  </AnimatePresence>
                </div>
              </div>

              {/* Floating Bottom-Left Micro-Badge */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{
                  duration: 4.5,
                  delay: 0.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-30 mt-3 mr-auto inline-flex items-center gap-1.5 rounded-full border border-sage/25 bg-sage-tint px-3.5 py-1.5 text-xs font-semibold text-sage shadow-md"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>
                  EHR Synced &amp; Care Team Escalation Ready &#10003;
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
