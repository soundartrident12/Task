"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Share2,
  Sparkles,
  X,
} from "lucide-react";
import type { BlogArticle } from "@/data/blogData";

interface ArticleReaderModalProps {
  article: BlogArticle | null;
  onClose: () => void;
  onRequestDemo: (presetWorkflow?: string) => void;
}

export default function ArticleReaderModal({
  article,
  onClose,
  onRequestDemo,
}: ArticleReaderModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [article, onClose]);

  const handleCopyLink = async () => {
    if (!article) return;
    const shareUrl = `${window.location.origin}/blog?article=${article.slug}`;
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
      {article && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-reader-title"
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

          {/* Reader Container */}
          <motion.article
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-stone bg-surface shadow-2xl"
          >
            {/* Close button floating top-right */}
            <button
              type="button"
              aria-label="Close article reader"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 cursor-pointer rounded-full border border-white/25 bg-espresso/65 p-2 text-white backdrop-blur-md transition-colors hover:bg-espresso"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Scrollable Article Body */}
            <div className="overflow-y-auto">
              {/* Full-Width Header Banner Image */}
              <div className="relative h-56 w-full overflow-hidden bg-tint sm:h-72">
                <Image
                  src={article.imageUrl}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 900px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/30 to-transparent"
                />
                <div className="absolute right-6 bottom-5 left-6 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center rounded-full bg-sage-tint px-3 py-1 text-xs font-semibold text-sage">
                    {article.category}
                  </span>
                  {article.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-white">
                      <Sparkles className="h-3 w-3" />
                      {article.badge}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1 text-xs font-medium text-espresso backdrop-blur-xs">
                    <Clock className="h-3.5 w-3.5 text-sage" />
                    {article.readTime}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-taupe">
                  <span className="font-semibold text-espresso">
                    {article.author}
                  </span>
                  <span aria-hidden="true">•</span>
                  <span>{article.authorRole}</span>
                  <span aria-hidden="true">•</span>
                  <span>{article.publishedDate}</span>
                </div>

                <h2
                  id="article-reader-title"
                  className="mt-3 font-display text-2xl font-bold leading-tight text-espresso sm:text-3xl"
                >
                  {article.title}
                </h2>

                <div className="mt-6 space-y-4 text-base leading-relaxed text-taupe">
                  {article.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Highlighted Key Clinical & Operational Takeaways */}
                <div className="mt-8 rounded-2xl border border-sage/20 bg-sage-tint p-6">
                  <h3 className="font-display text-base font-bold text-sage">
                    Key Clinical &amp; Operational Takeaways
                  </h3>
                  <ul className="mt-3.5 space-y-2.5">
                    {article.takeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-espresso"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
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
                        <span className="text-sage">Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-4 w-4 text-taupe" />
                        <span>Copy Article Link</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onRequestDemo("Full Sheela Omnichannel Platform");
                    }}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-terracotta px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta-hover active:scale-[0.98]"
                  >
                    <span>Request a Sheela Demo</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  );
}
