"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Check,
  ExternalLink,
  MapPin,
  Newspaper,
  Quote,
  Share2,
} from "lucide-react";
import {
  EXECUTIVE_QUOTES,
  FEATURED_PRESS_RELEASE,
  PARTNER_ORGANIZATIONS,
  ROLLOUT_PHASES,
} from "@/data/newsData";
import PartnershipEcosystem from "@/components/PartnershipEcosystem";
import PressReleaseModal from "@/components/PressReleaseModal";

interface NewsSectionProps {
  onOpenDemo: (presetWorkflow?: string) => void;
  asPageHeading?: boolean;
  showHeader?: boolean;
}

export default function NewsSection({
  onOpenDemo,
  asPageHeading = false,
  showHeader = true,
}: NewsSectionProps) {
  const [pressModalOpen, setPressModalOpen] = useState(false);
  const [activePhaseIdx, setActivePhaseIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}/news`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const HeadingTag = asPageHeading ? "h1" : "h2";

  return (
    <section
      id="news"
      className="border-t border-stone bg-tint/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sage">
              <Newspaper className="h-3.5 w-3.5" />
              <span>News &amp; Announcements</span>
            </span>
            <HeadingTag className="mt-4 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl lg:text-[2.65rem]">
              What&apos;s New at QurHealth?
            </HeadingTag>
            <p className="mt-4 text-base leading-relaxed text-taupe sm:text-lg">
              Announcements, traction, industry recognition, and milestones from our work automating healthcare workflows for patients and healthcare teams at scale.
            </p>
          </motion.div>
        )}

        {/* Featured Hero Press Release Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="mt-14 grid grid-cols-1 items-center gap-8 rounded-2xl border border-stone bg-surface p-6 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
        >
          {/* Left: Press Release Summary */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-tint px-3 py-1 text-sage">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
                </span>
                {FEATURED_PRESS_RELEASE.badge}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-stone bg-canvas px-2.5 py-1 text-taupe">
                <Calendar className="h-3.5 w-3.5 text-sage" />
                {FEATURED_PRESS_RELEASE.date}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-stone bg-canvas px-2.5 py-1 text-taupe">
                <MapPin className="h-3.5 w-3.5 text-terracotta" />
                {FEATURED_PRESS_RELEASE.location}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold leading-snug tracking-tight text-espresso sm:text-3xl">
              {FEATURED_PRESS_RELEASE.headline}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-base">
              {FEATURED_PRESS_RELEASE.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setPressModalOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-terracotta px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta-hover active:scale-[0.98]"
              >
                <span>Read Full Press Release</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone bg-canvas px-4 py-3 text-sm font-semibold text-espresso transition-colors hover:bg-tint"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-sage" />
                    <span className="text-sage">Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4 text-taupe" />
                    <span>Share Release</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Animated 3-Node Live Ecosystem Diagram */}
          <div className="lg:col-span-6">
            <PartnershipEcosystem />
          </div>
        </motion.div>

        {/* 3 Animated Executive Quote Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {EXECUTIVE_QUOTES.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="flex flex-col justify-between rounded-2xl border border-stone bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sage/35 hover:shadow-md"
            >
              <div>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                  <Quote className="h-4 w-4" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-espresso">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 border-t border-stone/80 pt-4">
                <div className="font-display text-sm font-bold text-espresso">
                  {item.name}
                </div>
                <div className="text-xs font-medium text-taupe">
                  {item.title} •{" "}
                  <span className="font-semibold text-sage">
                    {item.organization}
                  </span>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* Interactive Phased Deployment Roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-10 rounded-2xl border border-stone bg-surface p-6 shadow-sm sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-sage">
                Alterwood Health × Caring One × QurHealth
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-espresso">
                Phased Deployment Roadmap
              </h3>
            </div>
            <div className="text-xs font-semibold text-taupe">
              Click a phase to inspect rollout scope
            </div>
          </div>

          {/* Animated Progress Bar */}
          <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-tint">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-sage to-terracotta"
              initial={{ width: "33.33%" }}
              animate={{
                width: `${((activePhaseIdx + 1) / ROLLOUT_PHASES.length) * 100}%`,
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {ROLLOUT_PHASES.map((phase, idx) => {
              const isSelected = idx === activePhaseIdx;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setActivePhaseIdx(idx)}
                  className={`flex cursor-pointer flex-col justify-between rounded-xl border p-5 text-left transition-all ${
                    isSelected
                      ? "border-terracotta bg-canvas shadow-sm"
                      : "border-stone bg-surface hover:border-sage/35 hover:bg-canvas/60"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold uppercase tracking-wider text-espresso">
                        {phase.phase}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          phase.status === "Live Now"
                            ? "bg-sage-tint text-sage"
                            : phase.status === "Next Rollout"
                              ? "bg-terracotta/15 text-terracotta"
                              : "bg-tint text-taupe"
                        }`}
                      >
                        {phase.status}
                      </span>
                    </div>
                    <h4 className="mt-2.5 font-display text-base font-bold text-espresso">
                      {phase.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-taupe">
                      {phase.description}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-stone/70 pt-3 text-xs font-semibold text-sage">
                    {phase.metric}
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Partner Organization Cards & Bottom Action Bar */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PARTNER_ORGANIZATIONS.map((partner) => (
            <div
              key={partner.id}
              className="flex flex-col justify-between rounded-2xl border border-stone bg-surface p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-bold text-espresso">
                    {partner.name}
                  </h3>
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-sage-tint px-2.5 py-1 text-xs font-semibold text-sage transition-colors hover:bg-sage hover:text-white"
                  >
                    <span>{partner.website.replace("https://", "")}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <p className="mt-1 text-xs font-semibold text-terracotta">
                  {partner.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-taupe">
                  {partner.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Action Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-stone bg-surface px-6 py-5 shadow-xs sm:flex-row">
          <div className="text-sm font-medium text-taupe">
            Interested in deploying Sheela for your health plan or contact
            center?
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone bg-canvas px-4 py-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-tint"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-sage" />
                  <span className="text-sage">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4 text-taupe" />
                  <span>Copy Press Release Link</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenDemo("Pre-Visit Eligibility & Provider Hotline")
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-terracotta px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta-hover active:scale-[0.98]"
            >
              <span>Request a Sheela Demo</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Distraction-Free Press Release Reader Modal */}
      <PressReleaseModal
        isOpen={pressModalOpen}
        onClose={() => setPressModalOpen(false)}
        onRequestDemo={onOpenDemo}
      />
    </section>
  );
}
