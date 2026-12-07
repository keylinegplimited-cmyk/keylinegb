'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X, Phone } from 'lucide-react';
import { BRAND_INFO } from '@/lib/brand-data';
import { KEYLINE_EASE } from '@/components/MotionPrimitives';

const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Operations', href: '/#operations' },
  { label: 'Leadership', href: '/#team' },
  { label: 'Clients', href: '/#clients' },
];

export function KeylineMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`relative grid place-items-center bg-[#F56900] text-white font-display font-extrabold tracking-tighter shadow-sm transition-transform duration-300 group-hover:scale-[1.03] ${
          compact ? 'h-9 w-9 text-[22px]' : 'h-10 w-10 text-[25px]'
        }`}
        aria-hidden="true"
      >
        <span className="pr-1 leading-none">K</span>
        <span className="absolute top-[2px] right-[3px] text-[12px] font-bold leading-none">
          ↗
        </span>
      </span>
      <span className="flex flex-col">
        <span className="font-display text-[15px] font-extrabold leading-tight tracking-tight text-[#001773]">
          Keyline Growth{' '}
          <span className="font-semibold text-[#121C32]">Partners</span>
        </span>
        <span className="text-[10.5px] font-medium tracking-wide text-[#646D7A]">
          {BRAND_INFO.tagline}
        </span>
      </span>
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E8E1D3] bg-[#FAF7F2]/90 backdrop-blur-md shadow-[0_8px_30px_-18px_rgba(18,28,50,0.16)]'
          : 'border-b border-[#E8E1D3]/60 bg-[#FAF7F2]/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F56900] rounded-sm"
          aria-label="Keyline Growth Partners Limited home"
        >
          <KeylineMark />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative py-1.5 text-[13.5px] font-semibold text-[#121C32]/80 transition-colors hover:text-[#F56900]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${BRAND_INFO.phoneInternational.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#121C32] transition-colors hover:text-[#F56900]"
          >
            <Phone className="h-3.5 w-3.5 text-[#F56900]" />
            <span>{BRAND_INFO.phoneDisplay}</span>
          </a>

          <Link
            href="/contact"
            className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition-all duration-200 ${
              pathname === '/contact'
                ? 'bg-[#F56900]'
                : 'bg-[#121C32] hover:bg-[#F56900] hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#F56900]/20'
            }`}
          >
            <span>Partner With Us</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-[#E8E1D3] bg-white text-[#121C32]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: KEYLINE_EASE }}
            className="overflow-hidden border-t border-[#E8E1D3] bg-[#FAF7F2] lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-semibold text-[#121C32] transition-colors hover:bg-[#F4EFE6] hover:text-[#F56900]"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-2.5 border-t border-[#E8E1D3] pt-4">
                <a
                  href={`tel:${BRAND_INFO.phoneInternational.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#E8E1D3] bg-white px-4 py-2.5 text-sm font-semibold text-[#121C32]"
                >
                  <Phone className="h-4 w-4 text-[#F56900]" />
                  <span>Call {BRAND_INFO.phoneDisplay}</span>
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F56900] px-4 py-3 text-sm font-bold text-white"
                >
                  <span>Contact Our Team</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
