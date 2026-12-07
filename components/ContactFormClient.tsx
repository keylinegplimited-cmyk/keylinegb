'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  RotateCcw,
  Send,
} from 'lucide-react';
import { GEOPOLITICAL_ZONES, SERVICES } from '@/lib/brand-data';
import { KEYLINE_EASE } from '@/components/MotionPrimitives';

const ZONE_OPTIONS = [
  'Nationwide (All 6 Zones)',
  ...GEOPOLITICAL_ZONES.map((z) => z.name),
];

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('service') ?? '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [selectedZones, setSelectedZones] = useState<string[]>([
    'Lagos & South-West',
  ]);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    id: string;
    name: string;
    service: string;
  } | null>(null);

  useEffect(() => {
    if (serviceParam) {
      const matched = SERVICES.find(
        (s) => s.title.toLowerCase() === serviceParam.toLowerCase()
      );
      if (matched) {
        setService(matched.title);
      }
    }
  }, [serviceParam]);

  const toggleZone = (zoneName: string) => {
    setSelectedZones((prev) => {
      if (zoneName === 'Nationwide (All 6 Zones)') {
        return prev.includes(zoneName) ? [] : [zoneName];
      }
      const withoutNationwide = prev.filter(
        (item) => item !== 'Nationwide (All 6 Zones)'
      );
      return withoutNationwide.includes(zoneName)
        ? withoutNationwide.filter((item) => item !== zoneName)
        : [...withoutNationwide, zoneName];
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          service,
          zones: selectedZones,
          message,
          website,
        }),
      });

      const payload = (await res.json()) as {
        success?: boolean;
        id?: string;
        error?: string;
      };

      if (!res.ok) {
        throw new Error(
          payload.error || 'Unable to submit your inquiry at this moment.'
        );
      }

      setSubmittedData({
        id: payload.id ?? 'received',
        name,
        service,
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while sending your message.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setMessage('');
    setErrorMsg(null);
    setSubmittedData(null);
  };

  return (
    <div className="rounded-[32px] bg-white p-7 shadow-framer sm:p-11">
      <AnimatePresence mode="wait">
        {submittedData ? (
          <motion.div
            key="contact-success"
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: KEYLINE_EASE }}
            className="py-8 text-center sm:py-12"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <span className="mt-6 inline-block rounded-full bg-[#F56900]/10 px-3.5 py-1 font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#F56900]">
              Inquiry Dispatched
            </span>

            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#121C32] sm:text-3xl">
              Thank you, {submittedData.name}.
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#646D7A] sm:text-base">
              Your brief regarding{' '}
              <strong className="text-[#121C32]">{submittedData.service}</strong>{' '}
              has been delivered to our commercial leadership team. We will
              respond promptly with next steps.
            </p>

            <div className="mt-6 text-xs font-medium text-[#646D7A]">
              Dispatch Reference:{' '}
              <span className="font-mono font-bold text-[#001773]">
                {submittedData.id}
              </span>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-2 rounded-full border border-[#E8E1D3] bg-[#FAF7F2] px-6 py-2.5 font-display text-xs font-bold text-[#121C32] transition-colors hover:border-[#F56900] hover:text-[#F56900]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Send Another Inquiry</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="contact-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#F56900]">
                Commercial Brief
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#121C32]">
                Tell us about your sales mandate
              </h2>
              <p className="mt-1 text-sm text-[#646D7A]">
                All inquiries are routed directly to our team via our automated
                mail pipeline.
              </p>
            </div>

            {/* Honeypot hidden field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-sm text-red-800"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <div>
                  <p className="font-bold">Could not send message</p>
                  <p className="mt-0.5 text-xs leading-relaxed">{errorMsg}</p>
                </div>
              </div>
            )}

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="block font-display text-xs font-bold uppercase tracking-wider text-[#121C32]"
                >
                  Full Name <span className="text-[#F56900]">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Adebayo Ogunlesi"
                  className="mt-1.5 w-full border-b border-[#E8E1D3] bg-transparent py-2.5 text-sm text-[#121C32] placeholder:text-[#646D7A]/60 focus:border-[#F56900] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block font-display text-xs font-bold uppercase tracking-wider text-[#121C32]"
                >
                  Email Address <span className="text-[#F56900]">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full border-b border-[#E8E1D3] bg-transparent py-2.5 text-sm text-[#121C32] placeholder:text-[#646D7A]/60 focus:border-[#F56900] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block font-display text-xs font-bold uppercase tracking-wider text-[#121C32]"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="mt-1.5 w-full border-b border-[#E8E1D3] bg-transparent py-2.5 text-sm text-[#121C32] placeholder:text-[#646D7A]/60 focus:border-[#F56900] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="block font-display text-xs font-bold uppercase tracking-wider text-[#121C32]"
                >
                  Company / Brand Name
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Acme Consumer Goods Ltd."
                  className="mt-1.5 w-full border-b border-[#E8E1D3] bg-transparent py-2.5 text-sm text-[#121C32] placeholder:text-[#646D7A]/60 focus:border-[#F56900] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Service Selector */}
            <div>
              <label
                htmlFor="service"
                className="block font-display text-xs font-bold uppercase tracking-wider text-[#121C32]"
              >
                Primary Service Interest
              </label>
              <select
                id="service"
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1.5 w-full border-b border-[#E8E1D3] bg-transparent py-2.5 text-sm font-medium text-[#121C32] focus:border-[#F56900] focus:outline-none transition-colors"
              >
                {SERVICES.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
                <option value="Full-Spectrum Multi-Channel Mandate">
                  Full-Spectrum Multi-Channel Mandate
                </option>
              </select>
            </div>

            {/* Geopolitical Zone Multi-Select Pills */}
            <div>
              <span className="block font-display text-xs font-bold uppercase tracking-wider text-[#121C32]">
                Target Coverage Zones
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {ZONE_OPTIONS.map((zoneName) => {
                  const active = selectedZones.includes(zoneName);
                  return (
                    <button
                      key={zoneName}
                      type="button"
                      onClick={() => toggleZone(zoneName)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? 'bg-[#001773] text-white'
                          : 'bg-[#FAF7F2] text-[#646D7A] hover:bg-[#EFE9DD] hover:text-[#121C32]'
                      }`}
                    >
                      {zoneName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="block font-display text-xs font-bold uppercase tracking-wider text-[#121C32]"
              >
                Project Scope &amp; Objectives{' '}
                <span className="text-[#F56900]">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                minLength={10}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your product category, approximate headcount or retail coverage goals, and timeline..."
                className="mt-2 w-full rounded-2xl bg-[#FAF7F2]/80 px-4 py-3 text-sm text-[#121C32] placeholder:text-[#646D7A]/60 focus:bg-[#FAF7F2] focus:outline-none focus:ring-2 focus:ring-[#F56900]/25 transition-all"
              />
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#646D7A]">
                Protected commercial inquiry · Direct response within 1 business
                day.
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F56900] px-7 py-3.5 font-display text-sm font-bold text-white shadow-lg shadow-[#F56900]/20 transition-all hover:bg-[#DD5C00] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Inquiry</span>
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
