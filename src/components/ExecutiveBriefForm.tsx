'use client';

import React, { useState, useEffect } from 'react';
import { Send, MessageSquare, RotateCcw, CheckCircle2, Sparkles } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { STUDIO_COPY } from '@/lib/translations';
import { supabase } from '@/lib/supabase';
import { SimulatorOutput } from './ArchitectureSimulator';

export interface BriefPreset {
  track: string;
  features: string[];
  languages: string[];
  savings: string;
  sourceLabel: string;
  detailsText: string;
}

export function ExecutiveBriefForm({ preset }: { preset: BriefPreset | null }) {
  const { lang } = useLanguage();
  const t = STUDIO_COPY[lang].brief;

  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [track, setTrack] = useState('Institutional Advisory / Consulting');
  const [details, setDetails] = useState('');
  const [activePreset, setActivePreset] = useState<BriefPreset | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preset) {
      setTrack(preset.track);
      setDetails(preset.detailsText);
      setActivePreset(preset);
      setSubmitted(false);
    }
  }, [preset]);

  const handleReset = () => {
    setActivePreset(null);
    setTrack('');
    setDetails('');
  };

  const buildWhatsAppUrl = () => {
    const waHost = ['wa', 'me'].join('.');
    const phone = '237675557752';
    const text = [
      `Hello Salam Digital Studio,`,
      `Name: ${fullName || 'Prospective Partner'}`,
      company ? `Company: ${company}` : '',
      `Track: ${track || 'Custom Platform'}`,
      `Brief: ${details || 'Requesting executive consultation.'}`,
    ]
      .filter(Boolean)
      .join('\n');
    return `${['https:', '', waHost, phone].join('/')}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await supabase.from('studio_inquiries').insert({
      full_name: fullName,
      company,
      email,
      whatsapp,
      project_track: track || 'Custom Build',
      selected_features: activePreset?.features || [],
      languages_needed: activePreset?.languages || [lang.toUpperCase()],
      estimated_savings: activePreset?.savings || null,
      brief_details: details,
      source_preset: activePreset?.sourceLabel || 'Manual Entry',
    });
    setSubmitting(false);
    setSubmitted(true);
  };
                                       return (
    <section id="brief" className="bg-[#06241C] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C69749]">{t.eyebrow}</div>
        <h2 className="mt-2 font-serif text-2xl font-bold text-[#FAF8F3] sm:text-4xl">{t.title}</h2>
        <p className="mt-2 text-sm text-[#B9C8C0] sm:text-base">{t.subtitle}</p>

        {activePreset && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#C69749] bg-[#0D4A3A] px-4 py-3">
            <div className="flex items-center gap-2 font-mono text-xs text-[#E2BA72]">
              <Sparkles className="h-4 w-4 text-[#C69749]" />
              <span>{t.autoFilledBadge}: {activePreset.sourceLabel}</span>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2E5D4E] bg-[#06241C] px-3 py-1.5 font-mono text-[11px] text-[#FAF8F3] hover:border-[#C69749]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>{t.clearBtn}</span>
            </button>
          </div>
        )}

        {submitted ? (
          <div className="mt-8 rounded-2xl border border-[#C69749] bg-[#0D4A3A] p-8 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#E2BA72]" />
            <h3 className="mt-3 font-serif text-2xl font-bold text-[#FAF8F3]">{t.successTitle}</h3>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#C7D4CD]">{t.successDesc}</p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#C69749] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#06241C] hover:bg-[#E2BA72]"
            >
              <MessageSquare className="h-4 w-4" />
              <span>{t.whatsappBtn}</span>
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5 rounded-2xl border border-[#1E473B] bg-[#0B352A] p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)}
                placeholder={t.name}
                className="w-full rounded-xl border border-[#264D41] bg-[#06241C] px-4 py-3 text-sm text-[#FAF8F3] placeholder-[#7F988C] focus:border-[#C69749] focus:outline-none"
              />
              <input
                type="text" value={company} onChange={(e) => setCompany(e.target.value)}
                placeholder={t.company}
                className="w-full rounded-xl border border-[#264D41] bg-[#06241C] px-4 py-3 text-sm text-[#FAF8F3] placeholder-[#7F988C] focus:border-[#C69749] focus:outline-none"
              />
              <input
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder={t.email}
                className="w-full rounded-xl border border-[#264D41] bg-[#06241C] px-4 py-3 text-sm text-[#FAF8F3] placeholder-[#7F988C] focus:border-[#C69749] focus:outline-none"
              />
              <input
                type="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)}
                placeholder={t.whatsapp}
                className="w-full rounded-xl border border-[#264D41] bg-[#06241C] px-4 py-3 text-sm text-[#FAF8F3] placeholder-[#7F988C] focus:border-[#C69749] focus:outline-none"
              />
            </div>

            <input
              type="text" required value={track} onChange={(e) => setTrack(e.target.value)}
              placeholder={t.track}
              className="w-full rounded-xl border border-[#264D41] bg-[#06241C] px-4 py-3 text-sm text-[#E2BA72] placeholder-[#7F988C] focus:border-[#C69749] focus:outline-none"
            />

            <textarea
              rows={4} required value={details} onChange={(e) => setDetails(e.target.value)}
              placeholder={t.details}
              className="w-full rounded-xl border border-[#264D41] bg-[#06241C] px-4 py-3 text-sm text-[#FAF8F3] placeholder-[#7F988C] focus:border-[#C69749] focus:outline-none"
            />

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="submit" disabled={submitting}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#C69749] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#06241C] transition hover:bg-[#E2BA72] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? 'Transmitting...' : t.submitBtn}</span>
              </button>
              <a
                href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#2E5D4E] bg-[#06241C] px-6 py-3.5 text-xs font-semibold text-[#FAF8F3] transition hover:border-[#C69749]"
              >
                <MessageSquare className="h-4 w-4 text-[#C69749]" />
                <span>{t.whatsappBtn}</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </section>
  );
      }
              
