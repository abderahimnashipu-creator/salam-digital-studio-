'use client';

import React, { useState } from 'react';
import { Cpu, Zap, Calendar, ArrowDownCircle, Check } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { STUDIO_COPY } from '@/lib/translations';

export interface SimulatorOutput {
  track: string;
  features: string[];
  languages: string[];
  savings: string;
  sprint: string;
}

const TRACKS = [
  { id: 'advisory', label: 'Institutional Advisory / Consulting', legacyMonthly: 180, sprint: '4–6 Days' },
  { id: 'clinic', label: 'High-Ticket Clinic / Service Brand', legacyMonthly: 140, sprint: '3–5 Days' },
  { id: 'saas', label: 'Full-Stack EdTech / SaaS Platform', legacyMonthly: 320, sprint: '7–10 Days' },
  { id: 'whitelabel', label: 'White-Label Boutique Agency Partner', legacyMonthly: 220, sprint: '3–7 Days' },
];

const MODULES = [
  'Custom Mobile Admin CMS',
  'Auto-Translation Engine (EN/FR/AR/ES)',
  'WhatsApp Concierge & Booking Dispatch',
  'Public /verify Certificate Registry',
  'Interactive ROI / Pricing Calculator',
  'Offline-First PWA & Edge Caching',
];

const TARGET_LANGS = ['English (EN)', 'French (FR)', 'Arabic RTL (AR)', 'Spanish (ES)'];

export function ArchitectureSimulator({ onApplyBrief }: { onApplyBrief: (data: SimulatorOutput) => void }) {
  const { lang } = useLanguage();
  const t = STUDIO_COPY[lang].sim;

  const [trackIdx, setTrackIdx] = useState(0);
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Custom Mobile Admin CMS',
    'Auto-Translation Engine (EN/FR/AR/ES)',
    'WhatsApp Concierge & Booking Dispatch',
  ]);
  const [selectedLangs, setSelectedLangs] = useState<string[]>(['English (EN)', 'Arabic RTL (AR)']);

  const toggleItem = (list: string[], setList: (v: string[]) => void, item: string) => {
    if (list.includes(item)) {
      if (list.length > 1) setList(list.filter((x) => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  const track = TRACKS[trackIdx];
  const threeYearSavings = `$${((track.legacyMonthly + selectedModules.length * 25) * 36).toLocaleString()}`;
  const latency = `${Math.max(28, 46 - selectedModules.length * 2)}ms Edge`;
      const handleAutoFill = () => {
    onApplyBrief({
      track: track.label,
      features: selectedModules,
      languages: selectedLangs,
      savings: threeYearSavings,
      sprint: track.sprint,
    });
  };

  return (
    <section id="simulator" className="border-b border-[#1D4438] salam-galaxy-bg py-16 sm:py-24">

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C69749]">{t.eyebrow}</div>
        <h2 className="mt-2 font-serif text-2xl font-bold text-[#FAF8F3] sm:text-4xl">{t.title}</h2>
        <p className="mt-2 max-w-2xl text-sm text-[#B9C8C0] sm:text-base">{t.subtitle}</p>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 rounded-2xl border border-[#1E473B] bg-[#0B352A] p-6 lg:col-span-7">
            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-[#E2BA72]">{t.trackLabel}</label>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {TRACKS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTrackIdx(idx)}
                    className={`rounded-xl border p-3.5 text-start text-xs font-semibold transition ${
                      trackIdx === idx
                        ? 'border-[#C69749] bg-[#0D4A3A] text-[#FAF8F3]'
                        : 'border-[#1E473B] bg-[#06241C] text-[#B9C8C0] hover:border-[#2E5D4E]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-[#E2BA72]">{t.featuresLabel}</label>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {MODULES.map((mod) => {
                  const active = selectedModules.includes(mod);
                  return (
                    <button
                      key={mod}
                      type="button"
                      onClick={() => toggleItem(selectedModules, setSelectedModules, mod)}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-start text-xs transition ${
                        active
                          ? 'border-[#C69749] bg-[#0D4A3A] text-[#FAF8F3]'
                          : 'border-[#1E473B] bg-[#06241C] text-[#9FB3A8]'
                      }`}
                    >
                      <Check className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#E2BA72]' : 'text-[#2E5D4E]'}`} />
                      <span>{mod}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-[#E2BA72]">{t.langsLabel}</label>
              <div className="mt-3 flex flex-wrap gap-2">
                {TARGET_LANGS.map((lg) => {
                  const active = selectedLangs.includes(lg);
                  return (
                    <button
                      key={lg}
                      type="button"
                      onClick={() => toggleItem(selectedLangs, setSelectedLangs, lg)}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                        active
                          ? 'border-[#C69749] bg-[#C69749] font-bold text-[#06241C]'
                          : 'border-[#264D41] bg-[#06241C] text-[#B9C8C0]'
                      }`}
                    >
                      {lg}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#2E5D4E] bg-[#0D4A3A] p-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="rounded-xl border border-[#264D41] bg-[#06241C] p-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[#9FB3A8]">
                  <Cpu className="h-4 w-4 text-[#C69749]" />
                  <span>{t.savingsTitle}</span>
                </div>
                <div className="mt-1 font-serif text-3xl font-bold text-[#E2BA72]">{threeYearSavings}</div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#264D41] bg-[#06241C] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#9FB3A8]">
                    <Zap className="h-3.5 w-3.5 text-[#C69749]" />
                    <span>{t.speedTitle}</span>
                  </div>
                  <div className="mt-1 font-mono text-base font-bold text-[#FAF8F3]">{latency}</div>
                </div>
                <div className="rounded-xl border border-[#264D41] bg-[#06241C] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#9FB3A8]">
                    <Calendar className="h-3.5 w-3.5 text-[#C69749]" />
                    <span>{t.deliveryTitle}</span>
                  </div>
                  <div className="mt-1 font-mono text-base font-bold text-[#FAF8F3]">{track.sprint}</div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAutoFill}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C69749] px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#06241C] transition hover:bg-[#E2BA72]"
            >
              <ArrowDownCircle className="h-4 w-4" />
              <span>{t.applyBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

                    
