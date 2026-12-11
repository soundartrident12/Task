"use client";

import React, { useState } from "react";
import type { WorkflowScenarioId } from "@/data/sheelaData";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import StakeholderSection from "@/components/StakeholderSection";
import AgenticPlatformSection from "@/components/AgenticPlatformSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import BeyondVisitSection from "@/components/BeyondVisitSection";
import ImplementationTimeline from "@/components/ImplementationTimeline";
import ComplianceSection from "@/components/ComplianceSection";
import NewsSection from "@/components/NewsSection";
import BlogSection from "@/components/BlogSection";
import ConversionFooter from "@/components/ConversionFooter";
import DemoModal from "@/components/DemoModal";

export default function SheelaLandingClient() {
  const [activeScenario, setActiveScenario] =
    useState<WorkflowScenarioId>("eligibility");
  const [demoOpen, setDemoOpen] = useState(false);
  const [presetWorkflow, setPresetWorkflow] = useState<string | undefined>(
    undefined
  );

  const handleOpenDemo = (workflow?: string) => {
    setPresetWorkflow(workflow);
    setDemoOpen(true);
  };

  const handlePreviewWorkflow = (scenarioId: WorkflowScenarioId) => {
    setActiveScenario(scenarioId);
    const el = document.getElementById("live-preview");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-espresso">
      <Navbar onOpenDemo={handleOpenDemo} />
      <main className="flex-1">
        <HeroSection
          activeScenario={activeScenario}
          onSelectScenario={setActiveScenario}
          onOpenDemo={handleOpenDemo}
        />
        <AboutSection />
        <StakeholderSection />
        <AgenticPlatformSection />
        <CapabilitiesSection onPreviewWorkflow={handlePreviewWorkflow} />
        <BeyondVisitSection onOpenDemo={handleOpenDemo} />
        <ImplementationTimeline />
        <ComplianceSection />
        <NewsSection onOpenDemo={handleOpenDemo} />
        <BlogSection onOpenDemo={handleOpenDemo} />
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
