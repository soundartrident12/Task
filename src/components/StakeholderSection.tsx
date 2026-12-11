"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, Sparkles } from "lucide-react";

interface StakeholderSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  benefits: string[];
  image: string;
  imageAlt: string;
  ctaHref: string;
}

const STAKEHOLDER_SLIDES: StakeholderSlide[] = [
  {
    id: "health-plans",
    eyebrow: "Slide 01",
    title: "Health Plans & Payers",
    subtitle: "Make every member interaction more connected.",
    benefits: [
      "Automate high-volume member and provider inquiries.",
      "Improve access to benefits, eligibility, and claims information.",
      "Keep every interaction consistent, auditable, and human.",
    ],
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Healthcare professional preparing for a patient consultation",
    ctaHref: "#capabilities",
  },
  {
    id: "health-systems",
    eyebrow: "Slide 02",
    title: "Health Systems",
    subtitle: "Extend the reach of every care team.",
    benefits: [
      "Coordinate communication across departments and care settings.",
      "Reduce friction around scheduling, follow-up, and navigation.",
      "Give staff more time for the moments that need human judgment.",
    ],
    image:
      "https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Healthcare team moving through a bright hospital corridor",
    ctaHref: "#beyond-visit",
  },
  {
    id: "managed-service-organizations",
    eyebrow: "Slide 03",
    title: "Managed Service Organizations",
    subtitle: "Standardize operations across your network.",
    benefits: [
      "Centralize patient engagement across multiple practices.",
      "Deploy consistent workflows at scale.",
      "Reduce administrative overhead with unified automation.",
    ],
    image:
      "https://static.wixstatic.com/media/b2a07f_9edc7f4e54ae4e0cb4468fe4fbcddcf5~mv2.jpg",
    imageAlt:
      "Healthcare professionals collaborating around a shared patient-care workflow",
    ctaHref:
      "https://www-qurhealth-com.filesusr.com/html/b2a07f_b3c4709e57f2abeda3ac1b423e9ba007.html#",
  },
  {
    id: "care-providers",
    eyebrow: "Slide 04",
    title: "Care Providers",
    subtitle: "Give patients dependable support between visits.",
    benefits: [
      "Create reliable follow-up pathways without adding staff burden.",
      "Surface patient needs earlier through natural conversations.",
      "Connect voice, SMS, chat, web, and mobile experiences.",
    ],
    image:
      "https://images.unsplash.com/photo-1576765608866-5b51046452be?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Doctor providing attentive care to an older patient",
    ctaHref: "#beyond-visit",
  },
  {
    id: "specialty-networks",
    eyebrow: "Slide 05",
    title: "Specialty Networks",
    subtitle: "Bring precision to complex care journeys.",
    benefits: [
      "Guide patients through specialized protocols and next steps.",
      "Make escalation paths clear across distributed teams.",
      "Deliver consistent service while preserving clinical nuance.",
    ],
    image:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Clinical technology and healthcare equipment in a modern setting",
    ctaHref: "#capabilities",
  },
  {
    id: "employers",
    eyebrow: "Slide 06",
    title: "Employers & Benefits Teams",
    subtitle: "Make healthcare easier to navigate for every employee.",
    benefits: [
      "Answer common care and coverage questions around the clock.",
      "Help employees find the right next step with less friction.",
      "Support benefits teams with consistent, measurable engagement.",
    ],
    image:
      "https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Healthcare professionals reviewing a digital workflow on a tablet",
    ctaHref: "#about",
  },
  {
    id: "community-health",
    eyebrow: "Slide 07",
    title: "Community Health Organizations",
    subtitle: "Build continuity across the communities you serve.",
    benefits: [
      "Make trusted guidance available beyond traditional office hours.",
      "Support multilingual and multi-channel patient engagement.",
      "Create a more connected path from outreach to care.",
    ],
    image:
      "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Doctor speaking with a patient in a welcoming clinic",
    ctaHref: "#beyond-visit",
  },
];

export default function StakeholderSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  const currentSlide = STAKEHOLDER_SLIDES[activeIndex];

  useEffect(() => {
    if (isPaused || reducedMotion) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((index) => (index + 1) % STAKEHOLDER_SLIDES.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, reducedMotion]);

  const navigate = (nextIndex: number, nextDirection: number) => {
    setDirection(nextDirection);
    setActiveIndex(
      (nextIndex + STAKEHOLDER_SLIDES.length) % STAKEHOLDER_SLIDES.length
    );
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    setTouchStartX(event.changedTouches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;

    const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX;
    const distance = touchStartX - touchEndX;
    if (Math.abs(distance) > 45) {
      navigate(activeIndex + (distance > 0 ? 1 : -1), distance > 0 ? 1 : -1);
    }
    setTouchStartX(null);
  };

  return (
    <section
      id="stakeholders"
      aria-labelledby="stakeholder-heading"
      className="bg-canvas py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-sage-tint px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sage">
            <Sparkles className="h-3.5 w-3.5" />
            Built for healthcare
          </span>
          <h2
            id="stakeholder-heading"
            className="mt-5 font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl lg:text-[2.8rem]"
          >
            Built for Every Healthcare Stakeholder
          </h2>
          <p className="mt-4 text-base leading-relaxed text-taupe sm:text-lg">
            One intelligent engagement layer that adapts to the way healthcare
            organizations operate, collaborate, and care.
          </p>
        </motion.div>

        <div
          className="relative mt-12 overflow-hidden rounded-3xl border border-stone bg-surface shadow-[0_22px_70px_-38px_rgba(28,25,23,0.45)] sm:mt-14"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="grid min-h-[34rem] lg:grid-cols-[1.08fr_0.92fr]">
            <div className="relative min-h-[20rem] overflow-hidden bg-tint lg:min-h-[34rem]">
              <AnimatePresence initial={false} mode="wait" custom={direction}>
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, scale: reducedMotion ? 1 : 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: reducedMotion ? 1 : 1.02 }}
                  transition={{ duration: reducedMotion ? 0.2 : 0.7 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentSlide.image}
                    alt={currentSlide.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                    quality={84}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/5 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-espresso/10" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between lg:bottom-7 lg:left-7 lg:right-7">
                <span className="rounded-full border border-white/25 bg-espresso/45 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                  QurHealth stakeholder network
                </span>
                <span className="rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold tabular-nums text-espresso shadow-sm">
                  {String(activeIndex + 1).padStart(2, "0")}{" "}
                  <span className="px-1 text-taupe">/</span> 07
                </span>
              </div>
            </div>

            <div className="relative flex flex-col justify-between p-7 sm:p-10 lg:p-12">
              <div className="absolute right-7 top-7 hidden h-20 w-20 rounded-full border border-sage/15 sm:block" />
              <div className="absolute right-12 top-12 hidden h-2 w-2 rounded-full bg-terracotta sm:block" />

              <AnimatePresence initial={false} mode="wait" custom={direction}>
                <motion.div
                  key={currentSlide.id}
                  initial={{
                    opacity: 0,
                    y: reducedMotion ? 0 : 18,
                    x: reducedMotion ? 0 : direction > 0 ? 18 : -18,
                  }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  exit={{
                    opacity: 0,
                    y: reducedMotion ? 0 : -12,
                    x: reducedMotion ? 0 : direction > 0 ? -12 : 12,
                  }}
                  transition={{ duration: reducedMotion ? 0.2 : 0.45 }}
                  className="relative"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta">
                    {currentSlide.eyebrow}
                  </p>
                  <h3 className="mt-5 max-w-md font-display text-3xl font-bold leading-tight tracking-tight text-espresso sm:text-4xl">
                    {currentSlide.title}
                  </h3>
                  <p className="mt-4 max-w-md text-lg font-semibold leading-relaxed text-sage">
                    {currentSlide.subtitle}
                  </p>

                  <ul className="mt-7 max-w-md space-y-4">
                    {currentSlide.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-sm leading-relaxed text-taupe"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.a
                    href={currentSlide.ctaHref}
                    target={
                      currentSlide.ctaHref.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      currentSlide.ctaHref.startsWith("http")
                        ? "noreferrer"
                        : undefined
                    }
                    whileHover={reducedMotion ? undefined : { y: -2 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    className="mt-9 inline-flex items-center gap-2 rounded-xl bg-terracotta px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-terracotta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </motion.a>
                </motion.div>
              </AnimatePresence>

              <div className="mt-10 flex items-center justify-between border-t border-stone pt-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous stakeholder"
                    onClick={() => navigate(activeIndex - 1, -1)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-stone bg-surface text-espresso transition-colors hover:border-sage hover:bg-sage hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next stakeholder"
                    onClick={() => navigate(activeIndex + 1, 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-stone bg-surface text-espresso transition-colors hover:border-sage hover:bg-sage hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
                    onClick={() => setIsPaused((paused) => !paused)}
                    className="ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-stone bg-surface text-taupe transition-colors hover:border-sage hover:text-sage"
                  >
                    {isPaused ? (
                      <Play className="h-3.5 w-3.5" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                <div className="flex items-center gap-1.5">
                  {STAKEHOLDER_SLIDES.map((slide, index) => (
                    <button
                      key={slide.id}
                      type="button"
                      aria-label={`Go to ${slide.title}`}
                      onClick={() =>
                        navigate(index, index >= activeIndex ? 1 : -1)
                      }
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        index === activeIndex
                          ? "w-7 bg-terracotta"
                          : "w-1.5 bg-stone hover:bg-sage/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-taupe sm:hidden">
          Swipe to explore stakeholders
        </p>
      </div>
    </section>
  );
}
