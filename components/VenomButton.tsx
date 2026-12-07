'use client';

import React, { useId, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface VenomButtonProps {
  href: string;
  label: string;
  className?: string;
}

/**
 * Gooey SVG-filtered Venom CTA button with orbiting liquid droplets on hover.
 */
export function VenomButton({ href, label, className = '' }: VenomButtonProps) {
  const filterId = useId().replace(/:/g, '');
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setCursor({ x: relX * 26, y: relY * 14 });
  };

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setCursor({ x: 0, y: 0 });
      }}
      onMouseMove={handleMouseMove}
      className={`relative inline-block ${className}`}
    >
      {/* Hidden SVG Gooey Filter */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id={`venom-${filterId}`}>
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="6"
              result="blur"
            />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 21 -8"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Gooey Liquid Layer */}
      <div
        aria-hidden="true"
        style={{ filter: `url(#venom-${filterId})` }}
        className="pointer-events-none absolute -inset-3 flex items-center justify-center"
      >
        {/* Core liquid pill */}
        <motion.div
          animate={{
            scale: hovered ? 1.03 : 1,
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className="h-12 w-[calc(100%-24px)] rounded-full bg-[#F56900]"
        />

        {/* Orbiting Venom Tendril Blobs */}
        <motion.span
          animate={{
            x: hovered ? -72 + cursor.x * 0.8 : 0,
            y: hovered ? -18 + cursor.y * 1.1 : 0,
            scale: hovered ? 1 : 0.2,
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="absolute h-6 w-6 rounded-full bg-[#F56900]"
        />
        <motion.span
          animate={{
            x: hovered ? 78 + cursor.x * 1.1 : 0,
            y: hovered ? 17 + cursor.y * 0.9 : 0,
            scale: hovered ? 0.95 : 0.2,
          }}
          transition={{ type: 'spring', stiffness: 240, damping: 17 }}
          className="absolute h-5 w-5 rounded-full bg-[#F56900]"
        />
        <motion.span
          animate={{
            x: hovered ? 42 + cursor.x * 0.6 : 0,
            y: hovered ? -22 - cursor.y * 0.7 : 0,
            scale: hovered ? 0.8 : 0.15,
          }}
          transition={{ type: 'spring', stiffness: 290, damping: 20 }}
          className="absolute h-4 w-4 rounded-full bg-[#DD5C00]"
        />
        <motion.span
          animate={{
            x: hovered ? -38 - cursor.x * 0.7 : 0,
            y: hovered ? 21 + cursor.y * 0.8 : 0,
            scale: hovered ? 0.75 : 0.15,
          }}
          transition={{ type: 'spring', stiffness: 270, damping: 19 }}
          className="absolute h-4 w-4 rounded-full bg-[#DD5C00]"
        />
      </div>

      {/* Crisp Interactive Foreground Link */}
      <Link
        href={href}
        className="group relative z-10 inline-flex items-center gap-2.5 rounded-full bg-[#F56900] px-7 py-3.5 font-display text-sm font-bold text-white shadow-lg shadow-[#F56900]/25 transition-colors hover:bg-[#DD5C00]"
      >
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </div>
  );
}
