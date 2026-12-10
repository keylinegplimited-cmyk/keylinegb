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
  ArrowUpRight,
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
              Turning Fragmented Markets Into{' '}
              <span className="relative inline-block text-[#F56900]">
                Reliable Growth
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
              Strategy, partnerships, and disciplined execution for businesses
              building stronger operations and more reliable growth across Africa.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: KEYLINE_EASE }}
              className="mt-7 grid max-w-xl grid-cols-2 gap-x-6 gap-y-3 border-y border-[#E8E1D3] py-4 sm:grid-cols-4 sm:gap-x-4"
            >
              {['Strategy', 'Partnership', 'Execution', 'Growth'].map((pillar, index) => (
                <div key={pillar} className="flex items-center gap-2">
                  <span className="font-display text-[10px] font-extrabold text-[#F56900]">0{index + 1}</span>
                  <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#001773]">{pillar}</span>
                </div>
              ))}
            </motion.div>

            {/* Venom Gooey Primary CTA & Secondary Link */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: KEYLINE_EASE }}
              className="mt-9 flex flex-wrap items-center gap-7"
            >
              <VenomButton href="/contact" label="Build Your Growth Engine" />

              <Link
                href="/#services"
                className="group inline-flex items-center gap-2 border-b border-[#121C32]/30 pb-1.5 font-display text-sm font-bold text-[#121C32] transition-colors hover:border-[#F56900] hover:text-[#F56900]"
              >
                <span>Explore Services</span>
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

          {/* Smart 3D growth system: the four disciplines orbit a shared outcome. */}
          <motion.div
            ref={cardRef}
            onPointerMove={handleCardPointerMove}
            onPointerLeave={() => { mouseX.set(0); mouseY.set(0); }}
            style={{ rotateX, rotateY, transformPerspective: 1200 }}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: KEYLINE_EASE }}
            className="relative min-h-[440px] overflow-hidden rounded-[32px] border border-[#E8E1D3] bg-[#121C32] p-6 shadow-[0_28px_80px_-30px_rgba(0,23,115,0.55)] lg:col-span-5"
          >
            <div className="absolute inset-0 bg-keyline-grid-dark opacity-40" />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
              className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F56900]/30 border-dashed"
            />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15"
            />
            <div className="relative flex h-full min-h-[388px] items-center justify-center">
              <div className="absolute left-1/2 top-1/2 z-10 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-[#F56900] text-center text-white shadow-[0_0_60px_rgba(245,105,0,0.35)]">
                <span className="font-display text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/75">Outcome</span>
                <span className="mt-1 font-display text-lg font-extrabold leading-none">Reliable<br />Growth</span>
              </div>
              {[
                ['Strategy', 'top-5 left-1/2 -translate-x-1/2'],
                ['Partnership', 'right-2 top-1/2 -translate-y-1/2'],
                ['Execution', 'bottom-5 left-1/2 -translate-x-1/2'],
                ['Growth', 'left-2 top-1/2 -translate-y-1/2'],
              ].map(([label, position]) => (
                <motion.div
                  key={label}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, delay: label.length * 0.08, ease: 'easeInOut' }}
                  className={`absolute ${position} z-20 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-bold text-white backdrop-blur-md`}
                >
                  {label}
                </motion.div>
              ))}
              <div className="absolute inset-x-12 top-1/2 h-px bg-gradient-to-r from-transparent via-[#F56900]/60 to-transparent" />
              <div className="absolute inset-y-12 left-1/2 w-px bg-gradient-to-b from-transparent via-[#F56900]/60 to-transparent" />
            </div>
            <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between border-t border-white/10 pt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-300">
              <span>Market intelligence system</span>
              <ArrowUpRight className="h-4 w-4 text-[#F56900]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
