"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Check,
  ExternalLink,
  MapPin,
  Quote,
  Share2,
  X,
} from "lucide-react";
import {
  EXECUTIVE_QUOTES,
  FEATURED_PRESS_RELEASE,
  PARTNER_ORGANIZATIONS,
  ROLLOUT_PHASES,
} from "@/data/newsData";

interface PressReleaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestDemo: (presetWorkflow?: string) => void;
}

export default function PressReleaseModal({
  isOpen,
  onClose,
  onRequestDemo,
}: PressReleaseModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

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

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="press-release-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-espresso/50 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.article
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-stone bg-surface shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="flex items-center justify-between border-b border-stone bg-canvas px-6 py-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-tint px-3 py-1 text-sage">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-sage" />
                  {FEATURED_PRESS_RELEASE.badge}
                </span>
                <span className="inline-flex items-center gap-1 text-taupe">
                  <Calendar className="h-3.5 w-3.5 text-sage" />
                  {FEATURED_PRESS_RELEASE.date}
                </span>
                <span className="inline-flex items-center gap-1 text-taupe">
                  <MapPin className="h-3.5 w-3.5 text-terracotta" />
                  {FEATURED_PRESS_RELEASE.location}
                </span>
              </div>

              <button
                type="button"
                aria-label="Close press release reader"
                onClick={onClose}
                className="cursor-pointer rounded-xl border border-stone bg-surface p-2 text-taupe transition-colors hover:bg-tint hover:text-espresso"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-8 lg:p-10">
              <h2
                id="press-release-modal-title"
                className="font-display text-2xl font-bold leading-tight text-espresso sm:text-3xl"
              >
                {FEATURED_PRESS_RELEASE.headline}
              </h2>
              <p className="mt-3 text-base font-medium text-sage">
                {FEATURED_PRESS_RELEASE.subtitle}
              </p>

              {/* Deployment Overview */}
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-taupe sm:text-base">
                {FEATURED_PRESS_RELEASE.overviewParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Executive Quotes */}
              <div className="mt-10">
                <h3 className="font-display text-lg font-bold text-espresso">
                  Leadership Perspectives
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
                  {EXECUTIVE_QUOTES.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between rounded-2xl border border-stone bg-canvas p-5"
                    >
                      <div>
                        <Quote className="h-5 w-5 text-terracotta" />
                        <p className="mt-3 text-xs leading-relaxed text-espresso sm:text-sm">
                          &ldquo;{item.quote}&rdquo;
                        </p>
                      </div>
                      <div className="mt-4 border-t border-stone pt-3">
                        <div className="font-display text-xs font-bold text-espresso sm:text-sm">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-taupe">
                          {item.title}, {item.organization}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rollout Roadmap Summary */}
              <div className="mt-10 rounded-2xl border border-sage/20 bg-sage-tint/60 p-6">
                <h3 className="font-display text-base font-bold text-sage">
                  Phased Deployment Roadmap
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {ROLLOUT_PHASES.map((phase) => (
                    <div
                      key={phase.id}
                      className="rounded-xl border border-stone bg-surface p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-espresso">
                          {phase.phase}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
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
                      <p className="mt-2 text-xs font-semibold text-espresso">
                        {phase.title}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-taupe">
                        {phase.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Partner Organization Boilerplates */}
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {PARTNER_ORGANIZATIONS.map((partner) => (
                  <div
                    key={partner.id}
                    className="rounded-2xl border border-stone bg-canvas p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-sm font-bold text-espresso">
                        {partner.name}
                      </h4>
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-sage hover:text-terracotta"
                      >
                        <span>Visit</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-taupe">
                      {partner.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bottom Action Bar */}
              <div className="mt-8 flex flex-col items-stretch justify-between gap-3 border-t border-stone pt-6 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone bg-canvas px-4 py-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-tint"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-sage" />
                      <span className="text-sage">Press Link Copied</span>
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
                  onClick={() => {
                    onClose();
                    onRequestDemo("Pre-Visit Eligibility & Provider Hotline");
                  }}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-terracotta px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta-hover active:scale-[0.98]"
                >
                  <span>Request a Sheela Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  );
}
