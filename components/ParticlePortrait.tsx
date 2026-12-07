'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Sparkles, User } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

interface ParticlePortraitProps {
  src: string;
  alt: string;
}

/**
 * Interactive HTML5 Canvas Particle Portrait that scatters on cursor hover and springs back into shape.
 */
export function ParticlePortrait({ src, alt }: ParticlePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });
  const [mode, setMode] = useState<'particles' | 'photo'>('particles');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (mode !== 'particles') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setMode('photo');
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isCancelled = false;
    const particles: Particle[] = [];

    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = () => {
      if (isCancelled) return;

      const width = canvas.clientWidth || 360;
      const height = canvas.clientHeight || 400;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Offscreen sample canvas using cover-top framing
      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return;

      const scale = Math.max(width / img.width, height / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const drawX = (width - drawW) / 2;
      const drawY = 0; // object-top framing

      offCtx.drawImage(img, drawX, drawY, drawW, drawH);
      const imageData = offCtx.getImageData(0, 0, width, height).data;

      const step = width < 320 ? 7 : 6;
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4;
          const r = imageData[idx];
          const g = imageData[idx + 1];
          const b = imageData[idx + 2];
          const a = imageData[idx + 3];

          if (a < 120) continue;

          // Boost contrast slightly & add subtle Keyline warmth to highlights
          const color = `rgb(${r}, ${g}, ${b})`;
          particles.push({
            x: width / 2 + (Math.random() - 0.5) * 140,
            y: height / 2 + (Math.random() - 0.5) * 140,
            originX: x,
            originY: y,
            vx: 0,
            vy: 0,
            size: step * 0.44,
            color,
          });
        }
      }

      setReady(true);

      const render = () => {
        if (isCancelled) return;

        ctx.fillStyle = '#0D1424';
        ctx.fillRect(0, 0, width, height);

        const pointer = pointerRef.current;
        const radius = 78;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < radius * radius && distSq > 0.1) {
              const dist = Math.sqrt(distSq);
              const force = ((radius - dist) / radius) * 9.5;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          // Spring back to origin
          p.vx += (p.originX - p.x) * 0.085;
          p.vy += (p.originY - p.y) * 0.085;
          p.vx *= 0.82;
          p.vy *= 0.82;

          p.x += p.vx;
          p.y += p.vy;

          const speed = Math.abs(p.vx) + Math.abs(p.vy);
          ctx.fillStyle = speed > 2.2 ? '#F56900' : p.color;
          ctx.beginPath();
          ctx.arc(
            p.x,
            p.y,
            speed > 2.2 ? p.size * 1.15 : p.size,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }

        rafId = requestAnimationFrame(render);
      };

      rafId = requestAnimationFrame(render);
    };

    return () => {
      isCancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [src, mode]);

  return (
    <div
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      className="relative h-[380px] w-full overflow-hidden rounded-t-[150px] rounded-b-[28px] bg-[#0D1424] shadow-framer"
    >
      {/* Underlying Studio Photo (shown in photo mode or while particles load) */}
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover object-top transition-opacity duration-500 ${
          mode === 'photo' || !ready ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Interactive Particle Canvas */}
      {mode === 'particles' && (
        <canvas
          ref={canvasRef}
          aria-label={`${alt} interactive particle portrait`}
          className="absolute inset-0 h-full w-full cursor-crosshair"
        />
      )}

      {/* Mode Toggle & Hint */}
      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
        <span className="rounded-full bg-[#0D1424]/75 px-3 py-1 text-[10px] font-semibold text-white/85 backdrop-blur-sm">
          {mode === 'particles' ? 'Move cursor to disperse' : 'Studio portrait'}
        </span>

        <button
          type="button"
          onClick={() =>
            setMode((prev) => (prev === 'particles' ? 'photo' : 'particles'))
          }
          className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 font-display text-[10.5px] font-bold text-[#121C32] shadow-sm transition-colors hover:bg-[#F56900] hover:text-white"
        >
          {mode === 'particles' ? (
            <>
              <User className="h-3 w-3" />
              <span>Photo</span>
            </>
          ) : (
            <>
              <Sparkles className="h-3 w-3" />
              <span>Particles</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
