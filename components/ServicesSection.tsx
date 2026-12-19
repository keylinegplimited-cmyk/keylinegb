'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Layers,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import {
  FIELD_PROOF_GALLERY,
  SERVICES,
  SERVICES_SECTION_COPY,
} from '@/lib/brand-data';
import {
  ArchitecturalRule,
  KEYLINE_EASE,
  KeylineReveal,
} from '@/components/MotionPrimitives';

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  outsourcing: Briefcase,
  recruitment: UserCheck,
  consulting: TrendingUp,
  'training-development': GraduationCap,
};

const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  outsourcing: { src: FIELD_PROOF_GALLERY[1].src, alt: 'Keyline operations and outsourcing delivery' },
  recruitment: { src: FIELD_PROOF_GALLERY[4].src, alt: 'Keyline recruited talent and team collaboration' },
  consulting: { src: FIELD_PROOF_GALLERY[3].src, alt: 'Keyline consulting and stakeholder engagement' },
  'training-development': { src: FIELD_PROOF_GALLERY[0].src, alt: 'Keyline workforce training and development' },
};

const ROMAN_NUMERALS = ['i', 'ii', 'iii', 'iv', 'v'];

export function ServicesSection() {
  const [selectedId, setSelectedId] = useState<string>(SERVICES[0].id);
  const activeService =
    SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0];
  const ActiveIcon = SERVICE_ICONS[activeService.id] ?? Layers;

  return (
    <section
      id="services"
      className="border-t border-[#E8E1D3] bg-white/75 backdrop-blur-[2px] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <KeylineReveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F56900]">
                {SERVICES_SECTION_COPY.eyebrow}
              </span>
              <h2 className="mt-1 font-display text-3xl font-light tracking-tight text-[#121C32] sm:text-4xl">
                OUR <strong className="font-extrabold">SERVICES</strong>
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-[#646D7A] sm:text-base">
              {SERVICES_SECTION_COPY.intro}
            </p>
            <Link
              href="/operations"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#001773] transition-colors hover:text-[#F56900]"
            >
              Explore operations <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <ArchitecturalRule className="mt-6 mb-12" />
        </KeylineReveal>

        {/* Open Unboxed Service Explorer */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Borderless Hairline Index */}
          <div className="divide-y divide-[#E8E1D3] border-y border-[#E8E1D3] lg:col-span-5">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id] ?? Layers;
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedId(service.id)}
                  className="group relative flex w-full items-center gap-4 py-5 pl-4 pr-2 text-left transition-colors"
                >
                  {isSelected && (
                    <motion.span
                      layoutId="service-active-bar"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-[#F56900]"
                    />
                  )}
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isSelected
                        ? 'bg-[#001773] text-white'
                        : 'bg-[#FAF7F2] text-[#001773] group-hover:bg-[#F56900] group-hover:text-white'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span
                      className={`block text-[10.5px] font-bold uppercase tracking-[0.14em] ${
                        isSelected ? 'text-[#F56900]' : 'text-[#646D7A]'
                      }`}
                    >
                      {service.category}
                    </span>
                    <span
                      className={`mt-0.5 block font-display text-base transition-colors ${
                        isSelected
                          ? 'font-extrabold text-[#001773]'
                          : 'font-bold text-[#121C32] group-hover:text-[#F56900]'
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Open Editorial Canvas */}
          <div className="lg:col-span-7 lg:pl-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.3, ease: KEYLINE_EASE }}
              >
                <div className="image-sheen relative mb-8 h-48 overflow-hidden rounded-[26px] bg-[#001773] sm:h-60">
                  <Image
                    src={(SERVICE_IMAGES[activeService.id] ?? SERVICE_IMAGES.outsourcing).src}
                    alt={(SERVICE_IMAGES[activeService.id] ?? SERVICE_IMAGES.outsourcing).alt}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(min-width: 1024px) 52vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1424]/70 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-5 font-display text-[10px] font-extrabold uppercase tracking-[0.16em] text-white">Proof in practice</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF8F2] px-3.5 py-1 text-xs font-bold text-[#F56900]">
                    <ActiveIcon className="h-3.5 w-3.5" />
                    {activeService.category}
                  </span>
                  <span className="text-xs font-bold text-[#001773]">
                    · {activeService.metric}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#121C32] sm:text-4xl">
                  {activeService.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#646D7A] sm:text-lg">
                  {activeService.summary}
                </p>

                {activeService.subServices && activeService.subServices.length > 0 ? (
                  <div className="mt-8 border-t border-[#E8E1D3] pt-6">
                    <p className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-[#001773]">
                      What We Manage
                    </p>
                    <ul className="mt-4 space-y-3">
                      {activeService.subServices.map((sub, idx) => (
                        <li
                          key={sub.label}
                          className="flex items-start gap-3 border-b border-[#E8E1D3]/60 pb-3 text-sm leading-relaxed text-[#1A1E24]"
                        >
                          <span className="mt-0.5 font-display text-xs font-extrabold text-[#F56900] w-5 shrink-0">
                            {ROMAN_NUMERALS[idx] ?? idx + 1}.
                          </span>
                          <span>
                            <strong className="font-bold text-[#121C32]">
                              {sub.label}:
                            </strong>{' '}
                            {sub.description}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : activeService.deliverables.length > 0 ? (
                  <div className="mt-8 border-t border-[#E8E1D3] pt-6">
                    <p className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-[#001773]">
                      Service Outcomes
                    </p>
                    <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {activeService.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 border-b border-[#E8E1D3]/60 pb-3 text-sm font-medium leading-relaxed text-[#1A1E24]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F56900]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#646D7A]">
                    Tailored for Corporates &amp; Growth-Stage MSMEs
                  </span>
                  <Link
                    href={`/contact?service=${encodeURIComponent(activeService.title)}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#F56900] px-6 py-3.5 font-display text-xs font-bold text-white shadow-md shadow-[#F56900]/20 transition-all hover:bg-[#DD5C00] hover:-translate-y-0.5"
                  >
                    <span>Enquire About {activeService.shortTitle}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <KeylineReveal delay={0.1}>
          <div className="mt-16 flex flex-col items-start justify-between gap-5 rounded-[28px] bg-[#FAF7F2] px-7 py-8 sm:flex-row sm:items-center sm:px-10">
            <p className="max-w-2xl font-display text-base font-bold leading-snug text-[#121C32] sm:text-lg">
              {SERVICES_SECTION_COPY.cta}
            </p>
            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#001773] px-6 py-3.5 font-display text-xs font-bold text-white transition-all hover:bg-[#F56900]"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </KeylineReveal>
      </div>
    </section>
  );
}
