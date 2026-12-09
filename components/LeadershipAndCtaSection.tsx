'use client';

import React from 'react';
import Image from 'next/image';
import { Award, Globe, Mail, Phone } from 'lucide-react';
import { BRAND_INFO, TEAM_MEMBERS } from '@/lib/brand-data';
import {
  ArchitecturalRule,
  KeylineReveal,
  ScrollFocusReveal,
  ScrollParallax,
  StaggerGrid,
  StaggerItem,
} from '@/components/MotionPrimitives';
import { VenomButton } from '@/components/VenomButton';

export function LeadershipAndCtaSection() {
  const managingPartner =
    TEAM_MEMBERS.find((m) => m.featured) ?? TEAM_MEMBERS[0];
  const otherMembers = TEAM_MEMBERS.filter((m) => m.id !== managingPartner.id);

  return (
    <>
      {/* EXECUTIVE LEADERSHIP & TEAM (Open Editorial Portraits, No Outer Boxes) */}
      <section
        id="team"
        className="border-t border-[#E8E1D3] bg-[#FAF7F2] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <KeylineReveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F56900]">
                  Commercial Leadership
                </span>
                <h2 className="mt-1 font-display text-3xl font-light tracking-tight text-[#121C32] sm:text-4xl">
                  MEET THE <strong className="font-extrabold text-[#001773]">TEAM</strong>
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-[#646D7A] sm:text-base">
                Seasoned commercial strategists, key-account leaders, and
                hands-on field supervisors guiding daily revenue execution.
              </p>
            </div>
            <ArchitecturalRule className="mt-6 mb-14" />
          </KeylineReveal>

          {/* Featured Managing Partner Open Editorial Spread */}
          <KeylineReveal>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <ScrollParallax
                  offset={16}
                  scaleRange={[0.98, 1.01]}
                  className="relative mx-auto max-w-sm lg:max-w-none"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] rounded-tl-[72px] shadow-framer">
                    <Image
                      src={managingPartner.image}
                      alt={`${managingPartner.name}, ${managingPartner.role}`}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                </ScrollParallax>
              </div>

              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F56900]/10 px-3.5 py-1 font-display text-xs font-bold text-[#F56900]">
                    <Award className="h-3.5 w-3.5" />
                    {managingPartner.role}
                  </span>
                  <span className="text-xs font-semibold text-[#001773]">
                    {managingPartner.subtitle}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#121C32] sm:text-4xl">
                  {managingPartner.name}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#646D7A]">
                  {managingPartner.bio}
                </p>

                {managingPartner.markets && (
                  <div className="mt-6">
                    <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#121C32]">
                      <Globe className="h-3.5 w-3.5 text-[#F56900]" />
                      Cross-Border Market Experience
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {managingPartner.markets.map((country) => (
                        <span
                          key={country}
                          className="rounded-full bg-[#EFE9DD] px-3.5 py-1 text-xs font-semibold text-[#121C32]"
                        >
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#E8E1D3] pt-5">
                  <a
                    href={`mailto:${BRAND_INFO.primaryEmail}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#001773] transition-colors hover:text-[#F56900]"
                  >
                    <Mail className="h-4 w-4 text-[#F56900]" />
                    <span>{BRAND_INFO.primaryEmail}</span>
                  </a>
                  <a
                    href={`tel:${BRAND_INFO.phoneInternational.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#121C32] transition-colors hover:text-[#F56900]"
                  >
                    <Phone className="h-4 w-4 text-[#F56900]" />
                    <span>{BRAND_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </KeylineReveal>

          {/* Team Partners & Supervisors (Open Columns) */}
          <StaggerGrid className="mt-16 grid gap-12 border-t border-[#E8E1D3] pt-14 md:grid-cols-2">
            {otherMembers.map((member) => (
              <StaggerItem key={member.id}>
                <div className="group flex flex-col gap-6 sm:flex-row sm:items-start">
                  <div className="relative h-56 w-48 shrink-0 overflow-hidden rounded-[28px] rounded-tl-[72px] shadow-framer">
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.role}`}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-1">
                    <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#F56900]">
                      {member.role}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-extrabold text-[#121C32]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#001773]">
                      {member.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#646D7A]">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* FULL-BLEED LIGHT CONVERSION BAND (Alternates cleanly before Deep Midnight Footer) */}
      <section className="relative overflow-hidden border-t border-[#E8E1D3] bg-white py-20 text-[#121C32] sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F56900]/[0.07] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#001773]/[0.05] blur-3xl"
        />
        <ScrollFocusReveal className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F56900]">
              Ready to Expand Market Share?
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#121C32] sm:text-4xl">
              Deploy an auditable sales team across Nigeria in weeks, not{' '}
              <span className="text-[#001773]">quarters.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#646D7A] sm:text-base">
              Share your product category, target geopolitical zones, and
              channel goals. Our leadership team will prepare a tailored
              execution mandate.
            </p>
          </div>

          <VenomButton
            href="/contact"
            label="Start a Conversation"
            className="shrink-0"
          />
        </ScrollFocusReveal>
      </section>
    </>
  );
}
