'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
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
      {/* Hero-only corporate consulting backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/site-backdrop.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right saturate-[0.92]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(250, 247, 242, 0.88) 0%, rgba(250, 247, 242, 0.68) 48%, rgba(250, 247, 242, 0.34) 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FAF7F2]/80 to-transparent" />
      </div>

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
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: KEYLINE_EASE }}
              className="font-display text-[42px] font-extrabold leading-[1.03] tracking-[-0.038em] text-[#121C32] sm:text-[56px] xl:text-[64px]"
            >
              Building People. Transforming Businesses.{' '}
              <span className="relative inline-block text-[#F56900]">
                Driving Growth.
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.5, ease: KEYLINE_EASE }}
                  className="absolute -bottom-1 left-0 right-0 h-[3px] origin-left bg-[#001773]/25"
                />
              </span>
              <span className="text-[#001773]">.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: KEYLINE_EASE }}
              className="mt-6 grid max-w-xl grid-cols-2 gap-x-6 gap-y-3 border-y border-[#E8E1D3] py-4 sm:grid-cols-4 sm:gap-x-4"
            >
              {['Strategy', 'Partnership', 'Execution', 'Growth'].map((pillar, index) => (
                <div key={pillar} className="flex items-center gap-2">
                  <span className="font-display text-[10px] font-extrabold text-[#F56900]">0{index + 1}</span>
                  <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#001773]">{pillar}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: KEYLINE_EASE }}
              className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-[#2E3746] sm:text-lg"
            >
              <p>
                We are a strategic Human Resources and Business Consulting firm
                committed to helping organisations attract exceptional talent,
                optimise workforce performance, strengthen business operations,
                and achieve sustainable growth.
              </p>
              <p>
                Through innovative HR solutions, strategic workforce management,
                talent development, and business advisory services, we empower
                organisations to build stronger teams and create lasting
                business impact.
              </p>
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

          {/* 3D growth intelligence core: the hero's own branded growth engine. */}
          <motion.div
            ref={cardRef}
            onPointerMove={handleCardPointerMove}
            onPointerLeave={() => { mouseX.set(0); mouseY.set(0); }}
            style={{ rotateX, rotateY, transformPerspective: 1200 }}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: KEYLINE_EASE }}
            className="group relative min-h-[560px] lg:col-span-5"
          >
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F56900]/[0.07] blur-3xl" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#001773]/10 [transform:rotateX(68deg)]" />
            <div className="relative flex h-full min-h-[500px] items-center justify-center [perspective:1200px]">
              <div className="relative flex flex-1 items-center justify-center">
                <motion.div
                  aria-hidden="true"
                  animate={{ rotateY: [0, 360], rotateX: [7, -7, 7], y: [0, -10, 0] }}
                  transition={{ rotateY: { duration: 22, repeat: Infinity, ease: 'linear' }, rotateX: { duration: 7, repeat: Infinity, ease: 'easeInOut' }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative h-56 w-40"
                >
                  <div className="absolute inset-x-0 top-5 h-40 rounded-[22px] border border-white/30 bg-gradient-to-br from-[#FFB06F] via-[#F56900] to-[#7A2400] shadow-[0_0_80px_rgba(245,105,0,.45)] [transform:translateZ(34px)_rotateY(0deg)]" />
                  <div className="absolute inset-x-0 top-5 h-40 rounded-[22px] border border-white/20 bg-[#001773]/90 [transform:translateZ(-34px)_rotateY(180deg)]" />
                  <div className="absolute left-0 top-5 h-40 w-16 rounded-l-[22px] border border-white/15 bg-[#A13B0A] [transform:rotateY(-90deg)_translateZ(20px)]" />
                  <div className="absolute right-0 top-5 h-40 w-16 rounded-r-[22px] border border-white/15 bg-[#102653] [transform:rotateY(90deg)_translateZ(20px)]" />
                  <div className="absolute left-1/2 top-0 h-56 w-px origin-bottom bg-gradient-to-t from-[#F56900] via-white/80 to-transparent shadow-[0_0_16px_#F56900] [transform:rotateZ(31deg)_translateX(20px)]" />
                  <div className="absolute inset-5 flex items-center justify-center text-center text-white [transform:translateZ(36px)]">
                    <div className="relative h-20 w-20 overflow-hidden rounded-xl border border-white/20 shadow-[0_8px_24px_rgba(0,0,0,.18)]">
                      <Image
                        src="/images/keyline_logo.png"
                        alt="Keyline Growth Partners logo"
                        width={1500}
                        height={650}
                        className="absolute left-[-64px] top-[-26px] max-w-none h-auto w-[480px]"
                      />
                    </div>
                  </div>
                  <div className="absolute -bottom-8 left-1/2 h-8 w-40 -translate-x-1/2 rounded-[50%] bg-[#F56900]/25 blur-xl" />
                </motion.div>
                <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F56900]/20 [transform:rotateX(70deg)]" />
                <div className="absolute left-1/2 top-1/2 h-80 w-52 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-white/10 [transform:rotateY(70deg)]" />
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
