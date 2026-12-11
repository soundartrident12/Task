"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck2,
  CheckCircle2,
  ShieldCheck,
  X,
  ArrowRight,
} from "lucide-react";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialWorkflow?: string;
}

const ORG_TYPES = [
  "Health Plan / Payer",
  "Provider / Hospital",
  "Home Care Agency",
  "ACO / MCO",
  "Other",
] as const;

const WORKFLOW_OPTIONS = [
  "Benefits & Coverage Intelligence",
  "Pre-Visit Eligibility & Provider Hotline",
  "Automated Patient Follow-Ups",
  "Full Sheela Omnichannel Platform",
] as const;

export default function DemoModal({
  isOpen,
  onClose,
  initialWorkflow,
}: DemoModalProps) {
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [orgType, setOrgType] = useState<string>(ORG_TYPES[0]);
  const [workflowInterest, setWorkflowInterest] = useState<string>(
    initialWorkflow || WORKFLOW_OPTIONS[0]
  );
  const [prevInitialWorkflow, setPrevInitialWorkflow] = useState(initialWorkflow);
  const [submitted, setSubmitted] = useState(false);

  if (prevInitialWorkflow !== initialWorkflow) {
    setPrevInitialWorkflow(initialWorkflow);
    if (initialWorkflow) {
      setWorkflowInterest(initialWorkflow);
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleResetAndClose = () => {
    setSubmitted(false);
    setFullName("");
    setWorkEmail("");
    setOrganizationName("");
    setOrgType(ORG_TYPES[0]);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            className="fixed inset-0 bg-espresso/45 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-stone bg-surface p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={handleResetAndClose}
              className="absolute top-5 right-5 cursor-pointer rounded-xl border border-stone bg-canvas p-2 text-taupe transition-colors hover:bg-tint hover:text-espresso"
            >
              <X className="h-4 w-4" />
            </button>

            {!submitted ? (
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-sage-tint px-3 py-1 text-xs font-semibold text-sage">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>HIPAA-Ready Enterprise Walkthrough</span>
                </div>
                <h2
                  id="demo-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-espresso"
                >
                  Request a Sheela Demo
                </h2>
                <p className="mt-1.5 text-sm text-taupe">
                  See how deterministic agentic AI automates member, provider,
                  and post-discharge conversations for your organization.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="demo-full-name"
                      className="block text-xs font-semibold uppercase tracking-wide text-espresso"
                    >
                      Full Name
                    </label>
                    <input
                      id="demo-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Dr. Maya Lin"
                      className="mt-1.5 w-full rounded-xl border border-stone bg-canvas px-3.5 py-2.5 text-sm text-espresso placeholder:text-taupe/60 focus:border-terracotta focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-work-email"
                        className="block text-xs font-semibold uppercase tracking-wide text-espresso"
                      >
                        Work Email
                      </label>
                      <input
                        id="demo-work-email"
                        type="email"
                        required
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        placeholder="maya.lin@healthplan.org"
                        className="mt-1.5 w-full rounded-xl border border-stone bg-canvas px-3.5 py-2.5 text-sm text-espresso placeholder:text-taupe/60 focus:border-terracotta focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-org-name"
                        className="block text-xs font-semibold uppercase tracking-wide text-espresso"
                      >
                        Organization Name
                      </label>
                      <input
                        id="demo-org-name"
                        type="text"
                        required
                        value={organizationName}
                        onChange={(e) => setOrganizationName(e.target.value)}
                        placeholder="Pacific Care Health"
                        className="mt-1.5 w-full rounded-xl border border-stone bg-canvas px-3.5 py-2.5 text-sm text-espresso placeholder:text-taupe/60 focus:border-terracotta focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-org-type"
                        className="block text-xs font-semibold uppercase tracking-wide text-espresso"
                      >
                        Organization Type
                      </label>
                      <select
                        id="demo-org-type"
                        value={orgType}
                        onChange={(e) => setOrgType(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-stone bg-canvas px-3.5 py-2.5 text-sm text-espresso focus:border-terracotta focus:outline-none"
                      >
                        {ORG_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-workflow"
                        className="block text-xs font-semibold uppercase tracking-wide text-espresso"
                      >
                        Primary Workflow Interest
                      </label>
                      <select
                        id="demo-workflow"
                        value={workflowInterest}
                        onChange={(e) => setWorkflowInterest(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-stone bg-canvas px-3.5 py-2.5 text-sm text-espresso focus:border-terracotta focus:outline-none"
                      >
                        {WORKFLOW_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-terracotta px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta-hover active:scale-[0.98]"
                    >
                      <span>Schedule Live Walkthrough</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-4 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-tint text-sage">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-espresso">
                  Demo Request Confirmed
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-taupe">
                  Thank you, <span className="font-semibold text-espresso">{fullName}</span>. Our
                  healthcare solutions team has reserved a tailored{" "}
                  <span className="font-semibold text-sage">{workflowInterest}</span>{" "}
                  walkthrough for{" "}
                  <span className="font-semibold text-espresso">{organizationName}</span>.
                </p>

                <div className="mt-6 rounded-2xl border border-sage/20 bg-sage-tint/60 p-4 text-left">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sage">
                    <CalendarCheck2 className="h-4 w-4" />
                    <span>Simulated Scheduling Summary</span>
                  </div>
                  <dl className="mt-3 space-y-1.5 text-xs text-espresso">
                    <div className="flex justify-between gap-2">
                      <dt className="text-taupe">Organization Type:</dt>
                      <dd className="font-semibold">{orgType}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-taupe">Confirmation Sent To:</dt>
                      <dd className="font-semibold">{workEmail}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-taupe">Proposed Window:</dt>
                      <dd className="font-semibold text-sage">
                        Next Business Day • 10:30 AM EST
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-espresso px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-espresso/90 active:scale-[0.98]"
                >
                  Done
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
