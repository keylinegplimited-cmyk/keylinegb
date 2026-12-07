'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Radio,
} from 'lucide-react';
import {
  BRAND_INFO,
  GEOPOLITICAL_ZONES,
  HERO_METRICS,
} from '@/lib/brand-data';
import {
  AnimatedCounter,
  KEYLINE_EASE,
  ScrollParallax,
} from '@/components/MotionPrimitives';
import { VenomButton } from '@/components/VenomButton';

export function HeroSection() {
  const [activeZoneId, setActiveZoneId] = useState<string>('sw');

  const activeZone =
    GEOPOLITICAL_ZONES.find((z) => z.id === activeZoneId) ??
    GEOPOLITICAL_ZONES[0];

  // 3D Parallax Tilt Physics
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF7F2] pt-12 pb-16 sm:pt-20 sm:pb-24">
      {/* Flowing architectural circular backdrop with scroll parallax */}
      <ScrollParallax
        offset={42}
        scaleRange={[0.94, 1.05]}
        className="pointer-events-none absolute -right-40 -top-40"
      >
        <div
          aria-hidden="true"
          className="h-[680px] w-[680px] rounded-full border border-[#E8E1D3]/80 bg-gradient-to-br from-[#F56900]/[0.05] via-transparent to-[#001773]/[0.04]"
        />
      </ScrollParallax>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-[460px] w-[460px] rounded-full bg-[#001773]/[0.035] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Open Editorial Typography, Venom Button & Stat Strip */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: KEYLINE_EASE }}
              className="inline-flex items-center gap-3"
            >
              <span className="h-[2px] w-7 bg-[#F56900]" />
              <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#001773]">
                {BRAND_INFO.tagline}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: KEYLINE_EASE }}
              className="mt-6 font-display text-[42px] font-extrabold leading-[1.03] tracking-[-0.038em] text-[#121C32] sm:text-[56px] xl:text-[64px]"
            >
              Turning fragmented markets into{' '}
              <span className="relative inline-block text-[#F56900]">
                reliable revenue
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.5, ease: KEYLINE_EASE }}
                  className="absolute -bottom-1 left-0 right-0 h-[3px] origin-left bg-[#001773]/25"
                />
              </span>
              <span className="text-[#001773]">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: KEYLINE_EASE }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#646D7A] sm:text-lg"
            >
              Keyline Growth Partners Limited recruits, deploys, and manages
              dedicated field sales executives, telesales agents, and
              merchandisers across all six geopolitical zones of Nigeria,
              delivering auditable execution without the cost or risk of
              building an in-house sales force.
            </motion.p>

            {/* Venom Gooey Primary CTA & Secondary Link */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: KEYLINE_EASE }}
              className="mt-9 flex flex-wrap items-center gap-7"
            >
              <VenomButton href="/contact" label="Deploy Your Sales Force" />

              <Link
                href="/#services"
                className="group inline-flex items-center gap-2 border-b border-[#121C32]/30 pb-1.5 font-display text-sm font-bold text-[#121C32] transition-colors hover:border-[#F56900] hover:text-[#F56900]"
              >
                <span>Explore Capabilities</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* Open Typographic KPI Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: KEYLINE_EASE }}
              className="mt-12 grid grid-cols-2 gap-y-6 border-t border-[#E8E1D3] pt-7 sm:grid-cols-4 sm:divide-x sm:divide-[#E8E1D3]"
            >
              {HERO_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={idx > 0 ? 'sm:pl-6' : 'pr-4'}
                >
                  <div className="font-display text-2xl font-extrabold tracking-tight text-[#001773] sm:text-[28px]">
                    <AnimatedCounter
                      target={metric.value}
                      suffix={metric.suffix}
                    />
                  </div>
                  <p className="mt-1 text-xs font-medium leading-snug text-[#646D7A]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
