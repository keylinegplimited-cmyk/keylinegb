 'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BRAND_INFO } from '@/lib/brand-data';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0D1424] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-[430px] w-[430px] rounded-full border border-[#F56900]/15">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-8 rounded-full border border-dashed border-white/10"
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-20 top-20 h-28 w-28 rounded-full bg-[#F56900]/20 blur-3xl"
        />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-[#001773]/30 blur-3xl" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-10">
        <div className="relative grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.8 }} className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="relative block h-[76px] w-[280px] rounded-xl bg-white px-4 py-2 shadow-[0_10px_35px_rgba(0,0,0,0.24)]">
                <img
                  src="/images/keyline-wordmark-original.png"
                  alt={`${BRAND_INFO.name} — ${BRAND_INFO.tagline}`}
                  className="h-full w-full object-contain object-left"
                />
              </span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-300">
              {BRAND_INFO.coverQuote}. Commercial growth support across Africa.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-slate-300">
              <ShieldCheck className="h-4 w-4 text-[#F56900]" />
              <span>Incorporated in Nigeria · RC No. {BRAND_INFO.rcNumber}</span>
            </div>
          </motion.div>

          {/* Navigation Column */}
          <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.8, delay: 0.1 }} className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#F56900]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">
                  About & Story
                </Link>
              </li>
              <li>
                <Link href="/#values" className="hover:text-white transition-colors">
                  Mission, Vision & PAID-AI
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white transition-colors">
                  Commercial Growth Systems
                </Link>
              </li>
              <li>
                <Link href="/#operations" className="hover:text-white transition-colors">
                  Nationwide Operations
                </Link>
              </li>
              <li>
                <Link href="/#team" className="hover:text-white transition-colors">
                  Executive Leadership
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#F56900] font-semibold hover:underline">
                  Contact & Proposals
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact Column */}
          <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.8, delay: 0.18 }} className="lg:col-span-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#F56900]">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F56900]" />
                <div>
                  <a
                    href={`tel:${BRAND_INFO.phoneInternational.replace(/\s+/g, '')}`}
                    className="font-semibold text-white hover:text-[#F56900] transition-colors"
                  >
                    {BRAND_INFO.phoneInternational}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F56900]" />
                <div className="flex flex-col gap-1">
                  <a
                    href={`mailto:${BRAND_INFO.primaryEmail}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {BRAND_INFO.primaryEmail}
                  </a>
                  <a
                    href={`mailto:${BRAND_INFO.corporateEmail}`}
                    className="text-xs text-slate-400 hover:text-white transition-colors break-all"
                  >
                    {BRAND_INFO.corporateEmail}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F56900]" />
                <span>
                  Nigeria origin • Africa expansion corridor
                </span>
              </li>
            </ul>

            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F56900] px-5 py-2.5 text-xs font-bold text-white transition-all hover:bg-[#DD5C00]"
            >
              <span>Send Commercial Inquiry</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.
          </span>
          <span>
            RC {BRAND_INFO.rcNumber} • Lagos & Ibadan Origins • Across Africa
          </span>
        </div>
      </div>
    </footer>
  );
}
