'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  CheckSquare,
  Cpu,
  Globe2,
  MapPin,
  ShieldAlert,
  Users2,
} from 'lucide-react';
import {
  EXPANSION_TIMELINE,
  FIELD_PROOF_GALLERY,
  OPERATION_PILLARS,
} from '@/lib/brand-data';
import {
  ArchitecturalRule,
  KEYLINE_EASE,
  KeylineReveal,
  ScrollTimelineBeam,
  StaggerGrid,
  StaggerItem,
} from '@/components/MotionPrimitives';

const PILLAR_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  recruitment: Users2,
  discipline: CheckSquare,
  supervision: ShieldAlert,
  technology: Cpu,
  execution: Activity,
  accountability: BarChart3,
};

export function OperationsAndExpansionSection() {
  const [activePhase, setActivePhase] = useState(0);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  return (
    <>
      {/* OUR OPERATION: Open Unboxed 3x2 Grid directly on Warm Cream */}
      <section
        id="operations"
        className="border-t border-[#E8E1D3] bg-[#FAF7F2]/70 backdrop-blur-[2px] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <KeylineReveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F56900]">
                  Structure &amp; Accountability
                </span>
                <h2 className="mt-1 font-display text-3xl font-light tracking-tight text-[#121C32] sm:text-4xl">
                  OUR <strong className="font-extrabold text-[#001773]">OPERATION</strong>
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-[#646D7A] sm:text-base">
                We provide the people, structure, and commercial support that
                help businesses focus on their brand while we strengthen the
                operation behind it.
              </p>
            </div>
            <ArchitecturalRule className="mt-6 mb-14" />
          </KeylineReveal>

          <StaggerGrid className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {OPERATION_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] ?? Activity;
              return (
                <StaggerItem key={pillar.id}>
                  <div className="group flex flex-col items-start">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#001773] shadow-sm ring-1 ring-[#E8E1D3] transition-all duration-300 group-hover:bg-[#F56900] group-hover:text-white group-hover:ring-[#F56900]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-display text-xs font-extrabold tracking-widest text-[#F56900]">
                        {pillar.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-extrabold text-[#121C32]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#646D7A]">
                      {pillar.summary}
                    </p>
                    <span className="mt-5 block h-[2px] w-10 bg-[#E8E1D3] transition-all duration-300 group-hover:w-20 group-hover:bg-[#F56900]" />
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* OUR EXPANSION STORY: Harmonized Deep Midnight Navy Band with Scroll Timeline & Parallax */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0D1424] via-[#121C32] to-[#0A174E] py-20 text-white sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -bottom-32 h-[540px] w-[540px] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-[#001773]/30 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <KeylineReveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-2 font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F56900]">
                  <Globe2 className="h-3.5 w-3.5" />
                  <span>From Ibadan to West Africa</span>
                </span>
                <h2 className="mt-2 font-display text-3xl font-light tracking-tight sm:text-4xl">
                  OUR <strong className="font-extrabold">EXPANSION STORY</strong>
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Every new market taught lessons that shaped how Keyline
                recruits people, structures teams, advises leaders, and holds
                execution accountable.
              </p>
            </div>
            <ArchitecturalRule dark className="mt-6 mb-12" />
          </KeylineReveal>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Scroll-driven Vertical Timeline Rail */}
            <div className="relative space-y-2 pl-7 lg:col-span-6">
              <ScrollTimelineBeam className="absolute top-3 bottom-3 left-2.5 w-[2px] overflow-hidden rounded-full" />
              {EXPANSION_TIMELINE.map((stage, index) => {
                const isSelected = activePhase === index;
                return (
                  <motion.button
                    key={stage.phase}
                    type="button"
                    onClick={() => setActivePhase(index)}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2, ease: KEYLINE_EASE }}
                    className={`relative block w-full py-4 text-left transition-opacity ${
                      isSelected ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    <span
                      className={`absolute -left-[24px] top-5 h-3.5 w-3.5 rounded-full border-2 transition-all ${
                        isSelected
                          ? 'scale-125 border-white bg-[#F56900] shadow-[0_0_12px_rgba(245,105,0,0.9)]'
                          : 'border-white/40 bg-[#121C32]'
                      }`}
                    />
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#F56900]">
                        {stage.phase}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-300">
                        <MapPin className="h-3 w-3 text-[#F56900]" />
                        {stage.location}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {stage.summary}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* Interactive 4-Panel Field Execution Image Accordion */}
            <div className="lg:col-span-6">
              <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300">
                <span>On-Ground Execution Gallery</span>
                <span className="text-[#F56900]">Hover or Tap to Expand</span>
              </div>
              <div className="flex h-[460px] flex-col gap-3 sm:h-[430px] sm:flex-row">
                {FIELD_PROOF_GALLERY.slice(0, 4).map((item, idx) => {
                  const isExpanded = activeGalleryIdx === idx;
                  return (
                    <motion.button
                      key={item.src}
                      type="button"
                      onClick={() => setActiveGalleryIdx(idx)}
                      onMouseEnter={() => setActiveGalleryIdx(idx)}
                      layout
                      transition={{
                        layout: { type: 'spring', stiffness: 260, damping: 28 },
                      }}
                      className={`group relative overflow-hidden rounded-[26px] text-left focus:outline-none ${
                        isExpanded
                          ? 'flex-[3.4] ring-2 ring-[#F56900]/70'
                          : 'flex-[0.85] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={item.src}
                        alt={item.caption}
                        fill
                        className={`object-cover transition-transform duration-700 ${
                          isExpanded ? 'scale-100' : 'scale-110'
                        }`}
                      />
                      <div
                        className={`absolute inset-0 transition-opacity duration-300 ${
                          isExpanded
                            ? 'bg-gradient-to-t from-[#0D1424]/92 via-[#0D1424]/25 to-transparent'
                            : 'bg-[#0D1424]/55'
                        }`}
                      />

                      {/* Collapsed Index Label */}
                      {!isExpanded && (
                        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-display text-xs font-extrabold tracking-widest text-white/90 sm:bottom-6">
                          0{idx + 1}
                        </span>
                      )}

                      {/* Expanded Caption Overlay */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.28, ease: KEYLINE_EASE }}
                            className="absolute bottom-5 left-5 right-5"
                          >
                            <span className="inline-block rounded-full bg-[#F56900] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                              {item.location}
                            </span>
                            <p className="mt-2 font-display text-base font-bold leading-snug text-white">
                              {item.caption}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  );
                })}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {FIELD_PROOF_GALLERY.slice(4).map((item) => (
                  <div key={item.src} className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1424]/70 to-transparent" />
                    <span className="absolute bottom-3 left-3 right-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                      {item.location}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
