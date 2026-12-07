'use client';

import React, { useId, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useAnimationFrame } from 'framer-motion';

interface LiquidArchImageProps {
  src: string;
  alt: string;
  badge: string;
  quote: string;
}

/**
 * Arch-masked editorial image with an interactive SVG turbulence liquid distortion ripple on hover.
 */
export function LiquidArchImage({
  src,
  alt,
  badge,
  quote,
}: LiquidArchImageProps) {
  const filterId = useId().replace(/:/g, '');
  const [hovered, setHovered] = useState(false);
  const turbRef = useRef<SVGFETurbulenceElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);
  const currentScale = useRef(0);
  const phase = useRef(0);

  useAnimationFrame((_, delta) => {
    const targetScale = hovered ? 18 : 0;
    currentScale.current += (targetScale - currentScale.current) * 0.12;

    if (dispRef.current) {
      dispRef.current.setAttribute(
        'scale',
        currentScale.current.toFixed(2)
      );
    }

    if (hovered || currentScale.current > 0.3) {
      phase.current += delta * 0.0018;
      const fx = 0.015 + Math.sin(phase.current) * 0.004;
      const fy = 0.025 + Math.cos(phase.current * 1.2) * 0.005;
      if (turbRef.current) {
        turbRef.current.setAttribute(
          'baseFrequency',
          `${fx.toFixed(4)} ${fy.toFixed(4)}`
        );
      }
    }
  });

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative h-[390px] w-full overflow-hidden rounded-t-[160px] rounded-b-[28px] shadow-framer sm:h-[430px]"
    >
      {/* Liquid Turbulence SVG Filter */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id={`liquid-${filterId}`}>
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.015 0.025"
              numOctaves="2"
              seed="3"
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <motion.div
        animate={{ scale: hovered ? 1.04 : 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ filter: `url(#liquid-${filterId})` }}
        className="relative h-full w-full"
      >
        <Image src={src} alt={alt} fill className="object-cover object-center" />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1424]/88 via-[#0D1424]/20 to-transparent" />
      <div className="pointer-events-none absolute bottom-6 left-6 right-6 text-white">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-block rounded-full bg-[#F56900] px-3 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider">
            {badge}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/70">
            Hover to ripple
          </span>
        </div>
        <p className="mt-2.5 font-display text-sm font-bold leading-snug">
          “{quote}”
        </p>
      </div>
    </div>
  );
}
