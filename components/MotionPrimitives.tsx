'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  MotionConfig,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const KEYLINE_EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Architectural top scroll indicator echoing the Keyline brand mark line.
 */
export function ScrollKeyline() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] origin-left bg-[#F56900]"
      style={{ scaleX }}
    />
  );
}

/**
 * Smooth editorial reveal on scroll.
 */
export function KeylineReveal({
  children,
  className = '',
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: Math.min(y, 20) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.16, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, delay, ease: KEYLINE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-driven vertical parallax & subtle depth motion linked to scrollYProgress.
 */
export function ScrollParallax({
  children,
  className = '',
  offset = 32,
  scaleRange = [0.97, 1],
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
  scaleRange?: [number, number];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const y = useTransform(smoothProgress, [0, 1], [offset, -offset]);
  const scale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [scaleRange[0], scaleRange[1], scaleRange[0]]
  );

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale }}>{children}</motion.div>
    </div>
  );
}

/**
 * Scroll-driven section entrance that gently scales and fades into focus as it enters the viewport.
 */
export function ScrollFocusReveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'start 45%'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.38, 1], [0, 1, 0.9]);
  const y = useTransform(scrollYProgress, [0, 0.45, 1], [36, 0, -12]);
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [0.975, 1, 0.99]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, scale }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-driven vertical progress line for timeline sections.
 */
export function ScrollTimelineBeam({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 55%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      <div className="h-full w-full bg-white/15" />
      <motion.div
        style={{ scaleY }}
        className="absolute inset-0 origin-top bg-[#F56900]"
      />
    </div>
  );
}

/**
 * Hairline rule with an animated Keyline Orange indicator bar.
 */
export function ArchitecturalRule({
  dark = false,
  className = '',
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative h-px w-full overflow-hidden ${
        dark ? 'bg-white/15' : 'bg-[#E8E1D3]'
      } ${className}`}
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.85, ease: KEYLINE_EASE }}
        className="block h-[2px] w-20 origin-left bg-[#F56900]"
      />
    </div>
  );
}

/**
 * Animated count-up number triggered once on viewport entry.
 */
export function AnimatedCounter({
  target,
  suffix = '',
  durationMs = 1100,
}: {
  target: number;
  suffix?: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

/**
 * Orchestrated stagger container & item for cards/grids.
 */
export function StaggerGrid({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.16, margin: '0px 0px -8% 0px' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20, scale: 0.985, filter: 'blur(5px)' },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          transition: { duration: 0.6, ease: KEYLINE_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
