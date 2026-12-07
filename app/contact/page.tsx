import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BRAND_INFO, GEOPOLITICAL_ZONES } from '@/lib/brand-data';
import {
  ArchitecturalRule,
  KeylineReveal,
} from '@/components/MotionPrimitives';
import { ContactFormClient } from '@/components/ContactFormClient';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Partner with Keyline Growth Partners Limited for Field Sales Outsourcing, Telesales, Sales Process Outsourcing (SPO), Merchandising, and Sales Advisory across Nigeria.',
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-[#FAF7F2] py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-[#E8E1D3]/70 bg-[#F56900]/[0.03]"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <KeylineReveal>
          <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F56900]">
            Partner With Keyline
          </span>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#121C32] sm:text-5xl">
            CONTACT <span className="font-light">DETAILS</span>
            <span className="text-[#F56900]">.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#646D7A]">
            Whether you are an established FMCG conglomerate scaling distributor
            execution or a growing MSME seeking structured sales playbooks, let
            us build a reliable revenue engine for your brand.
          </p>
          <ArchitecturalRule className="mt-7 mb-12" />
        </KeylineReveal>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Open Unboxed Executive Contact Sidebar */}
          <KeylineReveal className="space-y-8 lg:col-span-5">
            <div>
              <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#F56900]">
                Direct Channels
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#121C32]">
                Speak Directly With Leadership
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#646D7A]">
                Connect with Dr. Olumide Owoeye and the Keyline commercial team
                for mandate scoping, territory audits, or workforce deployment.
              </p>
            </div>

            <div className="divide-y divide-[#E8E1D3] border-y border-[#E8E1D3]">
              <a
                href={`tel:${BRAND_INFO.phoneInternational.replace(/\s+/g, '')}`}
                className="group flex items-start gap-4 py-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#001773] text-white transition-colors group-hover:bg-[#F56900]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#646D7A]">
                    Phone / Direct Line
                  </span>
                  <span className="mt-0.5 block font-display text-base font-bold text-[#121C32] transition-colors group-hover:text-[#F56900]">
                    {BRAND_INFO.phoneDisplay} ({BRAND_INFO.phoneInternational})
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-4 py-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F56900] text-white">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#646D7A]">
                    Official Email Addresses
                  </span>
                  <a
                    href={`mailto:${BRAND_INFO.primaryEmail}`}
                    className="mt-0.5 block break-all font-display text-sm font-bold text-[#001773] transition-colors hover:text-[#F56900]"
                  >
                    {BRAND_INFO.primaryEmail}
                  </a>
                  <a
                    href={`mailto:${BRAND_INFO.corporateEmail}`}
                    className="mt-1 block break-all text-xs text-[#646D7A] transition-colors hover:text-[#121C32]"
                  >
                    {BRAND_INFO.corporateEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#001773] ring-1 ring-[#E8E1D3]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#646D7A]">
                    Operational Footprint
                  </span>
                  <span className="mt-0.5 block text-sm font-medium text-[#121C32]">
                    All {GEOPOLITICAL_ZONES.length} Geopolitical Zones of
                    Nigeria · West Africa Expansion
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-[#F56900]" />
                <div>
                  <p className="font-display text-sm font-bold text-[#121C32]">
                    Corporate Registration Verified
                  </p>
                  <p className="text-xs text-[#646D7A]">
                    {BRAND_INFO.name} · RC No. {BRAND_INFO.rcNumber}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-[#001773]" />
                <div>
                  <p className="font-display text-sm font-bold text-[#121C32]">
                    Rapid Mandate Scoping
                  </p>
                  <p className="text-xs text-[#646D7A]">
                    Initial commercial consultation within 24 business hours.
                  </p>
                </div>
              </div>
            </div>
          </KeylineReveal>

          {/* Right Resend Contact Sheet */}
          <KeylineReveal delay={0.1} className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-[32px] bg-white p-10 text-center text-sm text-[#646D7A] shadow-framer">
                  Loading inquiry form...
                </div>
              }
            >
              <ContactFormClient />
            </Suspense>
          </KeylineReveal>
        </div>
      </div>
    </section>
  );
}
