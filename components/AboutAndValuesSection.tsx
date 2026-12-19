'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Lightbulb, ShieldCheck, Target } from 'lucide-react';
import {
  ABOUT_STORY,
  FIELD_PROOF_GALLERY,
  MISSION_VISION,
  PAID_AI_VALUES,
} from '@/lib/brand-data';
import {
  ArchitecturalRule,
  KEYLINE_EASE,
  KeylineReveal,
  ScrollFocusReveal,
  ScrollParallax,
} from '@/components/MotionPrimitives';
import { LiquidArchImage } from '@/components/LiquidArchImage';

export function AboutAndValuesSection() {
  const [activeTab, setActiveTab] = useState<'about' | 'story'>('about');
  const [selectedValueId, setSelectedValueId] = useState<string>(
    PAID_AI_VALUES[0].id
  );

  const activeValue =
    PAID_AI_VALUES.find((v) => v.id === selectedValueId) ?? PAID_AI_VALUES[0];

  return (
    <section id="about" className="bg-[#FAF7F2]/70 backdrop-blur-[2px] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* About Us & Our Story Split */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <KeylineReveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F56900]">
                    Who We Are · Est. 2023
                  </span>
                  <h2 className="mt-1 font-display text-3xl font-light tracking-tight text-[#121C32] sm:text-4xl">
                    {activeTab === 'about' ? (
                      <>
                        ABOUT <strong className="font-extrabold">US</strong>
                      </>
                    ) : (
                      <>
                        OUR <strong className="font-extrabold">STORY</strong>
                      </>
                    )}
                  </h2>
                </div>

                {/* Underline Tab Switcher (No Pill Box) */}
                <div className="flex items-center gap-6 border-b border-[#E8E1D3]">
                  {(['about', 'story'] as const).map((tab) => {
                    const isActive = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={`relative pb-2.5 font-display text-xs font-bold transition-colors ${
                          isActive
                            ? 'text-[#001773]'
                            : 'text-[#646D7A] hover:text-[#121C32]'
                        }`}
                      >
                        <span>
                          {tab === 'about' ? 'About Us' : 'Our Story'}
                        </span>
                        {isActive && (
                          <motion.span
                            layoutId="about-story-underline"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F56900]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <ArchitecturalRule className="mt-4 mb-7" />
            </KeylineReveal>

            <AnimatePresence mode="wait">
              {activeTab === 'about' ? (
                <motion.div
                  key="about-panel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: KEYLINE_EASE }}
                  className="space-y-5"
                >
                  <p className="font-display text-xl font-bold leading-snug text-[#001773] sm:text-2xl">
                    {ABOUT_STORY.aboutHeadline}
                  </p>
                  <p className="text-base leading-relaxed text-[#1A1E24]">
                    {ABOUT_STORY.aboutCopy}
                  </p>
                  <p className="text-base leading-relaxed text-[#646D7A]">
                    {ABOUT_STORY.aboutDiscipline}
                  </p>
                  <div className="border-t border-[#E8E1D3] pt-5">
                    <h3 className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-[#001773]">
                      Why Partner with Us?
                    </h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {ABOUT_STORY.whyPartnerPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm font-medium leading-relaxed text-[#1A1E24]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F56900]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="story-panel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: KEYLINE_EASE }}
                  className="space-y-4"
                >
                  {ABOUT_STORY.storyParagraphs.map((paragraph, i) => (
                    <p
                      key={i}
                      className={`text-base leading-relaxed ${
                        i === 0
                          ? 'font-medium text-[#121C32]'
                          : 'text-[#646D7A]'
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Arch-Masked Editorial Photo with Scroll Parallax + Liquid Distortion */}
          <KeylineReveal delay={0.12} className="lg:col-span-5">
            <ScrollParallax
              offset={20}
              scaleRange={[0.98, 1.01]}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              <LiquidArchImage
                src="/team/newteam.jpeg"
                alt="Keyline Growth Partners team"
                badge="Ground-Level Execution"
                quote="Disciplined execution on the ground, not just strategy on paper, is what actually grows a brand’s market share."
              />
            </ScrollParallax>
          </KeylineReveal>
        </div>

        <KeylineReveal delay={0.08} className="mt-20">
          <div className="grid grid-cols-12 gap-3 sm:gap-5">
            {FIELD_PROOF_GALLERY.slice(4, 7).map((item, index) => (
              <div key={item.src} className={`image-sheen relative overflow-hidden rounded-[24px] ${index === 1 ? 'col-span-6 aspect-[1.35/1] sm:col-span-5 sm:aspect-[1.55/1]' : 'col-span-3 aspect-[.8/1] sm:col-span-3 sm:aspect-[.9/1]'}`}>
                <Image src={item.src} alt={item.caption} fill className="object-cover transition-transform duration-700 hover:scale-105" sizes="(min-width: 640px) 25vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1424]/65 to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 text-[9px] font-bold uppercase tracking-[0.14em] text-white sm:bottom-4 sm:left-4">{item.location}</span>
              </div>
            ))}
            <div className="col-span-3 hidden items-end border-l border-[#E8E1D3] pl-5 sm:flex sm:col-span-1">
              <span className="mb-1 font-display text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F56900] [writing-mode:vertical-rl]">A closer look at the work</span>
            </div>
          </div>
        </KeylineReveal>

        {/* Open Editorial Mission & Vision (No Heavy Rectangular Boxes) */}
        <div
          id="values"
          className="mt-24 grid gap-12 border-t border-[#E8E1D3] pt-16 lg:grid-cols-2 lg:gap-16"
        >
          <KeylineReveal>
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#001773] text-white shadow-sm">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F56900]">
                  Purpose
                </span>
                <h3 className="mt-1 font-display text-2xl font-light tracking-tight text-[#121C32] sm:text-3xl">
                  OUR <strong className="font-extrabold text-[#001773]">MISSION</strong>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#646D7A]">
                  {MISSION_VISION.mission}
                </p>
              </div>
            </div>
          </KeylineReveal>

          <KeylineReveal delay={0.1}>
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F56900] text-white shadow-sm">
                <Lightbulb className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F56900]">
                  Direction
                </span>
                <h3 className="mt-1 font-display text-2xl font-light tracking-tight text-[#121C32] sm:text-3xl">
                  OUR <strong className="font-extrabold text-[#F56900]">VISION</strong>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#646D7A]">
                  {MISSION_VISION.vision}
                </p>
              </div>
            </div>
          </KeylineReveal>
        </div>

        {/* Interactive PAID-AI Manifesto Band (Harmonized Midnight Navy + Warm Keyline Orange) */}
        <ScrollFocusReveal className="mt-16">
          <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-[#121C32] via-[#0D1424] to-[#0A174E] px-7 py-10 text-white shadow-framer-dark sm:px-12 sm:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-16 h-64 w-64 rounded-full bg-[#F56900]/15 blur-3xl"
            />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F56900]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>PAID-AI Standard</span>
                </div>
                <h3 className="mt-2 font-display text-3xl font-light tracking-tight">
                  OUR CORE <strong className="font-extrabold">VALUES</strong>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Every field rep, supervisor, and telesales specialist is
                  governed by our PAID-AI operating standard.
                </p>
              </div>

              <div className="lg:col-span-7">
                {/* Letter selectors; the selected value is explained below. */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  {PAID_AI_VALUES.map((val) => {
                    const isSelected = val.id === activeValue.id;
                    return (
                      <button
                        key={val.id}
                        type="button"
                        onClick={() => setSelectedValueId(val.id)}
                        aria-label={`Show ${val.name}`}
                        title={val.name}
                        className={`group flex items-center gap-2.5 rounded-full p-1.5 transition-all ${
                          isSelected
                            ? 'bg-[#F56900] text-white shadow-lg shadow-[#F56900]/25'
                            : 'bg-white/10 text-slate-200 hover:bg-white/15 hover:text-white'
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-full font-display text-base font-extrabold ${
                            isSelected
                              ? 'bg-white text-[#F56900]'
                              : 'bg-white/10 text-[#F56900]'
                          }`}
                        >
                          {val.letter}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Open Unboxed Value Statement */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeValue.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: KEYLINE_EASE }}
                    className="mt-6 border-t border-white/15 pt-5"
                  >
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="font-display text-xl font-extrabold text-[#F56900]">
                        {activeValue.letter}: {activeValue.name}
                      </span>
                      <span className="text-xs font-semibold text-slate-300">
                        {activeValue.summary}
                      </span>
                    </div>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200">
                      {activeValue.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </ScrollFocusReveal>
      </div>
    </section>
  );
}
