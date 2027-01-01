"use client";

import { ReactNode, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Activity, ClipboardList, HeartHandshake, Stethoscope } from "lucide-react";

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AboutScrollProgress() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#087F83] to-[#42B89A] pointer-events-none"
    />
  );
}

interface PerspectiveImageFrameProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
  delay?: number;
  maxTilt?: number;
}

export function PerspectiveImageFrame({
  children,
  className = "",
  immediate = false,
  delay = 0.12,
  maxTilt = 3.2,
}: PerspectiveImageFrameProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 160,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 160,
    damping: 22,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== "mouse" || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const revealProps = immediate
    ? {
        initial: { opacity: 1, clipPath: "inset(4% 0% 4% 0% round 12px)", scale: 0.985 },
        animate: { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 12px)", scale: 1 },
        transition: { duration: 0.7, delay, ease: EASE_EDITORIAL },
      }
    : {
        initial: { opacity: 1, clipPath: "inset(4% 0% 4% 0% round 12px)", scale: 0.985 },
        whileInView: { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 12px)", scale: 1 },
        viewport: { once: true, amount: 0.18 },
        transition: { duration: 0.7, delay, ease: EASE_EDITORIAL },
      };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1100 }}
      className={className}
    >
      <motion.div
        {...revealProps}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="will-change-transform transition-shadow duration-300 hover:shadow-lg rounded-xl"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ParallaxAccent({
  children,
  className = "",
  offset = 12,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export interface ClinicalStep {
  num: string;
  title: string;
  desc: string;
}

const STEP_ICONS = [Stethoscope, ClipboardList, Activity, HeartHandshake];

export function InteractiveClinicalApproach({ steps }: { steps: ClinicalStep[] }) {
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="space-y-6">
      {/* Interactive Stage Progress Bar */}
      <div className="hidden lg:grid grid-cols-4 gap-6 items-center">
        {steps.map((step, idx) => {
          const isActive = activeIdx === idx;
          return (
            <button
              key={step.num}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-pressed={isActive}
              className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087F83] rounded"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`text-xs font-bold tracking-[0.14em] transition-colors ${
                    isActive ? "text-[#087F83]" : "text-[#64748B] group-hover:text-[#102344]"
                  }`}
                >
                  STAGE {step.num}
                </span>
                <div className="relative h-[2px] flex-1 bg-[#E2E8F0] overflow-hidden rounded-full">
                  {isActive && (
                    <motion.div
                      layoutId={prefersReduced ? undefined : "clinical-approach-bar"}
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 bg-[#087F83]"
                    />
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* 4-Stage Layered Perspective Cards (tap-friendly on mobile, interactive elevation on desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {steps.map((step, idx) => {
          const Icon = STEP_ICONS[idx % STEP_ICONS.length];
          const isActive = activeIdx === idx;

          return (
            <motion.button
              key={step.num}
              type="button"
              onClick={() => setActiveIdx(idx)}
              onMouseEnter={() => setActiveIdx(idx)}
              aria-pressed={isActive}
              initial={prefersReduced ? false : { opacity: 1, y: 10 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_EDITORIAL }}
              whileHover={prefersReduced ? undefined : { y: -3 }}
              className={`group text-left rounded-xl border p-5 sm:p-6 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83] ${
                isActive
                  ? "border-[#087F83] bg-white shadow-md"
                  : "border-[#E2E8F0] bg-[#F7F9FA] hover:bg-white hover:border-[#087F83]/50"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                    isActive
                      ? "bg-[#087F83] border-[#087F83] text-white"
                      : "bg-white border-[#E2E8F0] text-[#087F83] group-hover:border-[#087F83]/40"
                  }`}
                >
                  <Icon size={18} />
                </span>
                <span
                  className={`text-xs font-bold tracking-[0.14em] transition-colors ${
                    isActive ? "text-[#087F83]" : "text-[#64748B]"
                  }`}
                >
                  {step.num}
                </span>
              </div>

              <h3 className="text-[1.125rem] sm:text-[1.2rem] font-bold text-[#102344] leading-snug">
                {step.title}
              </h3>

              <p className="mt-2 text-sm text-[#475569] leading-[1.65]">{step.desc}</p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
