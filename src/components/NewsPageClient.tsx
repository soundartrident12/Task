"use client";

import React, { useState } from "react";
import { Newspaper, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import NewsSection from "@/components/NewsSection";
import ConversionFooter from "@/components/ConversionFooter";
import DemoModal from "@/components/DemoModal";

export default function NewsPageClient() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [presetWorkflow, setPresetWorkflow] = useState<string | undefined>(
    undefined
  );

  const handleOpenDemo = (workflow?: string) => {
    setPresetWorkflow(workflow);
    setDemoOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-espresso">
      <Navbar onOpenDemo={handleOpenDemo} />
      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-stone bg-[radial-gradient(ellipse_at_top,_rgba(235,243,241,0.95),_rgba(250,248,245,1)_60%)] py-16 sm:py-20">
          <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-sage/20 bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sage shadow-sm">
                <Newspaper className="h-3.5 w-3.5" />
                QurHealth Newsroom
              </span>
              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-espresso sm:text-5xl">
                News, partnerships, and product momentum
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-taupe sm:text-lg">
                Follow QurHealth milestones as we bring dependable, healthcare-first AI to real clinical and operational workflows.
              </p>
              <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-sage-tint px-3 py-1.5 text-xs font-semibold text-sage">
                <ShieldCheck className="h-3.5 w-3.5" />
                Built for trusted healthcare operations
              </div>
            </div>
          </div>
        </section>
        <NewsSection onOpenDemo={handleOpenDemo} />
      </main>
      <ConversionFooter onOpenDemo={handleOpenDemo} />
      <DemoModal
        isOpen={demoOpen}
        onClose={() => setDemoOpen(false)}
        initialWorkflow={presetWorkflow}
      />
    </div>
  );
}
