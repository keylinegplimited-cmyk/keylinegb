'use client';

import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
} from 'framer-motion';
import { Layers } from 'lucide-react';
import { KEYLINE_EASE } from '@/components/MotionPrimitives';

const STACK_LAYERS = [
  {
    id: 'telemetry',
    level: 'Layer 04',
    title: 'CRM & Cash / Stock Audit',
    subtitle: 'Daily transparency & reporting',
    detail:
      'Every field visit, telesales conversion, stock count, and cash collection is logged in real time and reconciled daily.',
    surface: 'bg-[#F56900] text-white border-[#DD5C00]',
    tagColor: 'text-white/90',
  },
  {
    id: 'squads',
    level: 'Layer 03',
    title: 'Field, Telesales & Merchandising Squads',
    subtitle: 'All 6 geopolitical zones',
    detail:
      'Dedicated territory teams executing van sales, open-market trade, phone re-orders, and in-store planogram compliance.',
    surface: 'bg-[#121C32] text-white border-[#2C3444]',
    tagColor: 'text-[#F56900]',
  },
  {
    id: 'workforce',
    level: 'Layer 02',
    title: 'Recruitment, Vetting & Payroll Engine',
    subtitle: 'Zero in-house HR drag',
    detail:
      'End-to-end talent sourcing, background checks, onboarding, training, supervision, and monthly payroll administration.',
    surface: 'bg-[#001773] text-white border-[#0A174E]',
    tagColor: 'text-slate-200',
  },
  {
    id: 'playbooks',
    level: 'Layer 01',
    title: 'Route-to-Market & MSME Playbooks',
    subtitle: 'Strategic commercial foundation',
    detail:
      'Distributor network structuring, territory zoning, and custom sales playbooks tailored to Nigerian and West African trade.',
    surface: 'bg-[#EFE9DD] text-[#121C32] border-[#E8E1D3]',
    tagColor: 'text-[#001773]',
  },
] as const;

export function ExplodedArchitecture() {
  const [activeLayerId, setActiveLayerId] = useState<string>(
    STACK_LAYERS[0].id
  );

  const activeLayer =
    STACK_LAYERS.find((l) => l.id === activeLayerId) ?? STACK_LAYERS[0];

  return (
    <div className="mt-20 border-t border-[#E8E1D3] pt-16">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-2 font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F56900]">
            <Layers className="h-3.5 w-3.5" />
            <span>Execution Stack</span>
          </span>
          <h3 className="mt-1 font-display text-2xl font-extrabold text-[#121C32] sm:text-3xl">
            Inside Keyline’s 4-Layer Execution Stack
          </h3>
        </div>

      </div>

      <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
        {/* Left: permanently stacked execution layers */}
        <div className="relative flex min-h-[380px] items-center justify-center lg:col-span-6">
          <div className="relative flex w-full max-w-[360px] flex-col items-center justify-center py-8">
            {STACK_LAYERS.map((layer) => {
              const isSelected = layer.id === activeLayer.id;
              return (
                <ExplodedLayerTile
                  key={layer.id}
                  layer={layer}
                  isSelected={isSelected}
                  onSelect={() => setActiveLayerId(layer.id)}
                />
              );
            })}
          </div>
        </div>

        {/* Right: Active Layer Specification */}
        <div className="lg:col-span-6">
          <div className="divide-y divide-[#E8E1D3] border-y border-[#E8E1D3]">
            {STACK_LAYERS.map((layer) => {
              const isSelected = layer.id === activeLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayerId(layer.id)}
                  onMouseEnter={() => setActiveLayerId(layer.id)}
                  className="flex w-full items-start gap-4 py-4 text-left transition-colors"
                >
                  <span
                    className={`mt-0.5 font-display text-xs font-extrabold uppercase tracking-wider ${
                      isSelected ? 'text-[#F56900]' : 'text-[#646D7A]'
                    }`}
                  >
                    {layer.level}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-display text-base font-bold transition-colors ${
                          isSelected ? 'text-[#001773]' : 'text-[#121C32]'
                        }`}
                      >
                        {layer.title}
                      </span>
                      <span className="text-[11px] font-medium text-[#646D7A]">
                        {layer.subtitle}
                      </span>
                    </div>
                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: KEYLINE_EASE }}
                          className="overflow-hidden pt-1.5 text-sm leading-relaxed text-[#646D7A]"
                        >
                          {layer.detail}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function ExplodedLayerTile({
  layer,
  isSelected,
  onSelect,
}: {
  layer: (typeof STACK_LAYERS)[number];
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onMouseEnter={onSelect}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.25, ease: KEYLINE_EASE }}
      className={`relative -my-2 w-64 rounded-2xl border px-5 py-4 text-left shadow-xl transition-shadow sm:w-72 ${
        layer.surface
      } ${isSelected ? 'ring-2 ring-[#F56900] ring-offset-2 ring-offset-white' : ''}`}
    >
      <span
        className={`block font-display text-[10px] font-extrabold uppercase tracking-[0.16em] ${layer.tagColor}`}
      >
        {layer.level}
      </span>
      <span className="mt-1 block font-display text-sm font-extrabold leading-tight">
        {layer.title}
      </span>
    </motion.button>
  );
}
