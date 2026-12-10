'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
  FIELD_PROOF_GALLERY,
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
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: KEYLINE_EASE }}
              className="font-display text-[42px] font-extrabold leading-[1.03] tracking-[-0.038em] text-[#121C32] sm:text-[56px] xl:text-[64px]"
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
            className="group relative min-h-[560px] overflow-hidden rounded-[32px] border border-[#E8E1D3] bg-[#0A1228] p-6 shadow-[0_28px_80px_-30px_rgba(0,23,115,0.55)] lg:col-span-5"
          >
            <div className="absolute inset-0 bg-keyline-grid-dark opacity-40" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(245,105,0,0.2),transparent_27%),radial-gradient(circle_at_20%_90%,rgba(0,52,190,0.35),transparent_35%)]" />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
              className="absolute left-1/2 top-[46%] h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F56900]/35 border-dashed [transform-style:preserve-3d]"
            />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="absolute left-1/2 top-[46%] h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 [transform:rotateX(68deg)]"
            />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute left-1/2 top-[46%] h-44 w-72 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#F56900]/40 [transform:rotateX(70deg)]"
            />
            <div className="relative flex h-full min-h-[500px] items-center justify-center [perspective:1000px]">
              <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-[42%] border border-[#F56900]/20 bg-[#F56900]/[0.03] shadow-[inset_0_0_80px_rgba(245,105,0,.06)] [transform:rotateX(62deg)_rotateZ(18deg)]" />
              <motion.div
                aria-hidden="true"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="absolute left-1/2 top-[46%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-[34%] border border-dashed border-white/15 [transform:rotateX(64deg)_rotateZ(-15deg)]"
              />
              <motion.div
                aria-hidden="true"
                animate={{ rotateY: [0, 360], rotateX: [10, -10, 10], y: [0, -8, 0] }}
                transition={{ rotateY: { duration: 18, repeat: Infinity, ease: 'linear' }, rotateX: { duration: 6, repeat: Infinity, ease: 'easeInOut' }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
                style={{ transformStyle: 'preserve-3d' }}
                className="hero-growth-core absolute left-1/2 top-[46%] z-10 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-[38%] bg-gradient-to-br from-[#FFB06F] via-[#F56900] to-[#8C2700] shadow-[0_0_90px_rgba(245,105,0,0.55)]"
              >
                <div className="absolute inset-3 rounded-[35%] border border-white/30 bg-white/10 backdrop-blur-sm" />
                <div className="absolute inset-0 rounded-[38%] border-2 border-white/10 [transform:translateZ(20px)]" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
                  <span className="font-display text-[9px] font-extrabold uppercase tracking-[0.18em] text-white/75">Keyline core</span>
                  <span className="mt-2 font-display text-xl font-extrabold leading-none">Market<br />Momentum</span>
                </div>
              </motion.div>
              {[['Signal', 'top-10 left-3', 'rotate-[-8deg]'], ['Reach', 'right-0 top-28', 'rotate-[7deg]'], ['Velocity', 'bottom-20 right-5', 'rotate-[-5deg]'], ['Impact', 'bottom-16 left-0', 'rotate-[6deg]']].map(([label, position, tilt], index) => (
                <motion.div
                  key={label}
                  animate={{ y: [0, index % 2 ? -7 : 7, 0], rotate: [0, index % 2 ? 2 : -2, 0] }}
                  transition={{ duration: 4 + index * 0.4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.22 }}
                  className={`absolute ${position} ${tilt} z-20 rounded-2xl border border-white/20 bg-white/[0.09] px-3.5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_15px_35px_rgba(0,0,0,0.22)] backdrop-blur-xl`}
                >
                  <span className="mb-1 block h-1.5 w-1.5 rounded-full bg-[#F56900] shadow-[0_0_10px_#F56900]" />
                  {label}
                </motion.div>
              ))}
              {[0, 1, 2, 3, 4, 5].map((node) => (
                <motion.span
                  key={node}
                  animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.25, 0.8] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: node * 0.3, ease: 'easeInOut' }}
                  className={`absolute z-20 h-1.5 w-1.5 rounded-full bg-[#F56900] shadow-[0_0_14px_#F56900] ${['left-[22%] top-[29%]', 'right-[18%] top-[40%]', 'right-[23%] bottom-[28%]', 'left-[18%] bottom-[34%]', 'left-[38%] top-[16%]', 'right-[38%] bottom-[15%]'][node]}`}
                />
              ))}
              <motion.div
                initial={{ opacity: 0, x: 18, y: -12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.65, ease: KEYLINE_EASE }}
                className="image-sheen absolute right-5 top-5 z-30 h-24 w-20 rotate-[7deg] overflow-hidden rounded-2xl border border-white/25 bg-white/10 p-1.5 shadow-2xl backdrop-blur-md"
              >
                <Image src={FIELD_PROOF_GALLERY[1].src} alt="Keyline trade channel execution" fill className="object-cover opacity-90" sizes="80px" />
                <span className="absolute bottom-2 left-2 right-2 text-[8px] font-bold uppercase tracking-[0.14em] text-white drop-shadow">Trade</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -18, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8, ease: KEYLINE_EASE }}
                className="image-sheen absolute bottom-14 left-5 z-30 h-20 w-28 -rotate-[6deg] overflow-hidden rounded-2xl border border-white/25 bg-white/10 p-1.5 shadow-2xl backdrop-blur-md"
              >
                <Image src={FIELD_PROOF_GALLERY[4].src} alt="Keyline commercial planning team" fill className="object-cover opacity-90" sizes="112px" />
                <span className="absolute bottom-2 left-2 right-2 text-[8px] font-bold uppercase tracking-[0.14em] text-white drop-shadow">People</span>
              </motion.div>
              {[
                ['01', 'top-1/2 left-3'], ['02', 'top-1/2 right-3']
              ].map(([label, position]) => <span key={label} className={`absolute ${position} z-20 font-display text-[10px] font-bold tracking-[0.2em] text-white/35`}>{label}</span>)}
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
