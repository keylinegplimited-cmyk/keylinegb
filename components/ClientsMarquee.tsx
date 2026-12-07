'use client';

import React from 'react';
import Image from 'next/image';
import { CLIENTS } from '@/lib/brand-data';
import { KeylineReveal } from '@/components/MotionPrimitives';

export function ClientsMarquee() {
  const loopItems = [...CLIENTS, ...CLIENTS];

  return (
    <section
      id="clients"
      className="border-y border-[#E8E1D3] bg-white py-12 sm:py-14 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <KeylineReveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F56900]">
              Trusted Commercial Execution
            </p>
            <h2 className="mt-1 font-display text-2xl font-light tracking-tight text-[#121C32] sm:text-3xl">
              OUR <strong className="font-extrabold text-[#001773]">CLIENTS</strong>
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[#646D7A]">
            Managing sales accounts across hundreds of client brands spanning
            FMCG, agro-allied, fintech agency banking, and consumer goods.
          </p>
        </KeylineReveal>
      </div>

      {/* Box-free floating client logo marquee */}
      <div className="marquee-wrapper relative mt-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32"
        />

        <div className="animate-marquee-left items-center gap-12 px-6">
          {loopItems.map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="group flex shrink-0 flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative flex h-16 w-36 items-center justify-center">
                <Image
                  src={client.logo}
                  alt={client.alt}
                  width={144}
                  height={64}
                  className="max-h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="mt-2 font-display text-xs font-bold text-[#121C32]">
                {client.name}
              </span>
              <span className="text-[10px] font-medium text-[#646D7A]">
                {client.sector}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
