"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { NAV_ITEMS } from "@/data/sheelaData";

interface NavbarProps {
  onOpenDemo: (presetWorkflow?: string) => void;
}

export function QurHealthMark() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="36" height="36" rx="10" fill="#2E6F65" />
      <path
        d="M18 8.5C12.7533 8.5 8.5 12.7533 8.5 18C8.5 23.2467 12.7533 27.5 18 27.5C20.068 27.5 21.982 26.839 23.541 25.717L26.5 28.5"
        stroke="#FAF8F5"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="18" cy="18" r="4.2" fill="#D95D39" />
      <circle cx="24.5" cy="11.5" r="2" fill="#EBF3F1" />
    </svg>
  );
}

export default function Navbar({ onOpenDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-stone/80 bg-canvas/88 shadow-[0_10px_30px_-24px_rgba(28,25,23,0.45)] backdrop-blur-xl"
            : "border-b border-transparent bg-canvas/70 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
          >
            <QurHealthMark />
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold tracking-tight text-espresso">
                QurHealth
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-sage">
                Sheela AI
              </span>
            </div>
          </a>

          {/* Center: Desktop Nav */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-1 lg:flex xl:gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.dropdown?.length);
              const isOpen = openDropdown === item.label;

              if (!hasDropdown) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium text-taupe transition-colors hover:bg-tint/80 hover:text-espresso xl:px-3 xl:text-sm"
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenDropdown(isOpen ? null : item.label)
                    }
                    className={`flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
                      isOpen
                        ? "bg-tint text-espresso"
                        : "text-taupe hover:bg-tint/80 hover:text-espresso"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-terracotta" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && item.dropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        className="absolute left-0 top-full pt-2"
                      >
                        <div className="w-64 rounded-2xl border border-stone bg-surface p-2 shadow-lg">
                          <div className="mb-1 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-sage">
                            {item.label}
                          </div>
                          {item.dropdown.map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.href}
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-espresso transition-colors hover:bg-tint hover:text-terracotta"
                            >
                              <span>{sub.label}</span>
                              <ArrowRight className="h-3.5 w-3.5 opacity-40" />
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right: CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenDemo()}
              className="hidden cursor-pointer items-center gap-2 rounded-xl bg-terracotta px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-14px_rgba(217,93,57,0.8)] transition-all hover:-translate-y-0.5 hover:bg-terracotta-hover active:translate-y-0 sm:inline-flex"
            >
              <span>Request Demo</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-stone bg-surface p-2 text-espresso transition-colors hover:bg-tint lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-espresso/40 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-stone bg-canvas p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-stone pb-4">
                <div className="flex items-center gap-2.5">
                  <QurHealthMark />
                  <span className="font-display text-lg font-bold text-espresso">
                    QurHealth
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-stone bg-surface p-2 text-espresso hover:bg-tint"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 flex-1 space-y-1 overflow-y-auto pr-1">
                {NAV_ITEMS.map((item) => {
                  const hasDropdown = Boolean(item.dropdown?.length);
                  const expanded = mobileExpanded === item.label;

                  if (!hasDropdown) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-xl px-3 py-2.5 text-base font-medium text-espresso hover:bg-tint"
                      >
                        {item.label}
                      </a>
                    );
                  }

                  return (
                    <div key={item.label} className="rounded-xl">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded(expanded ? null : item.label)
                        }
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-base font-medium text-espresso hover:bg-tint"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-taupe transition-transform ${
                            expanded ? "rotate-180 text-terracotta" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded && item.dropdown && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4"
                          >
                            <div className="space-y-1 border-l border-stone py-1 pl-3">
                              {item.dropdown.map((sub) => (
                                <a
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="block rounded-lg px-2.5 py-1.5 text-sm text-taupe hover:bg-tint hover:text-espresso"
                                >
                                  {sub.label}
                                </a>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-stone pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenDemo();
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-terracotta px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta-hover active:scale-[0.98]"
                >
                  <span>Request Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
