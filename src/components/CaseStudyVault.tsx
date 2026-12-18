'use client';

import React, { useState, useEffect } from 'react';
import { Monitor, Smartphone, ExternalLink, Layers, CheckCircle2 } from 'lucide-react';
import { useLanguage, Lang } from '@/lib/i18n';
import { STUDIO_COPY } from '@/lib/translations';
import { supabase } from '@/lib/supabase';

export interface CaseStudyPreset {
  id: string;
  name: string;
  region: string;
  track: string;
  stack: string[];
  metrics: string;
  summary: string;
  hostParts: string[];
}

export const DEFAULT_CASE_STUDIES: CaseStudyPreset[] = [
  {
    id: 'qantara',
    name: 'Qantara Islamic Finance Consulting',
    region: 'Yaoundé • GCC Advisory',
    track: 'Institutional Advisory & Trilingual Portal',
    stack: ['Next.js 15', 'Supabase RLS', 'EN/FR/AR RTL', 'Auto-Translate CMS'],
    metrics: '99/100 Speed • $0/mo Cloud Hosting',
    summary: 'Institutional trilingual advisory platform with native Arabic RTL mirroring, automated EN->FR/AR publishing, scheduled articles, and live macro-inflation intelligence.',
    hostParts: ['qantara-web-three', 'vercel', 'app'],
  },
  {
    id: 'gcepass',
    name: 'GCE Pass Cameroon EdTech SaaS',
    region: 'Cameroon • Nationwide PWA',
    track: 'Full-Stack EdTech SaaS & Realtime Multiplayer',
    stack: ['Next.js PWA', 'Supabase Realtime', 'Offline Engine', 'Mobile Money'],
    metrics: '71+ Live Exams • 5-Player Study Halls',
    summary: 'Offline-first exam preparation platform featuring interactive simulators, 5-player live study rooms, teacher class portals, and automated mistake-bank analytics.',
    hostParts: ['gce-pass', 'vercel', 'app'],
  },
];

function pickLocale(row: Record<string, unknown>, field: string, lang: Lang): string {
  if (lang !== 'en' && row[`${field}_${lang}`]) return String(row[`${field}_${lang}`]);
  return String(row[field] || '');
}

export function CaseStudyVault({ onSelectPreset }: { onSelectPreset: (preset: CaseStudyPreset) => void }) {
  const { lang } = useLanguage();
  const t = STUDIO_COPY[lang].vault;
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    supabase.from('studio_case_studies').select('*').order('display_order', { ascending: true })
      .then(({ data }) => { if (data) setRows(data); });
  }, []);

  const dynamicStudies: CaseStudyPreset[] = rows.map((row) => ({
    id: String(row.id),
    name: String(row.name),
    region: pickLocale(row, 'region', lang),
    track: pickLocale(row, 'track', lang),
    stack: Array.isArray(row.stack) ? (row.stack as string[]) : [],
    metrics: pickLocale(row, 'metrics', lang),
    summary: pickLocale(row, 'summary', lang),
    hostParts: String(row.host_url || '').split('.'),
  }));

  const studies = [...DEFAULT_CASE_STUDIES, ...dynamicStudies];
  const active = studies[activeIdx] || studies[0];
  const liveUrl = ['https:', '', active.hostParts.join('.')].join('/');
    return (
    <section id="work" className="border-b border-[#1D4438] bg-[#082B22] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C69749]">{t.eyebrow}</div>
        <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#FAF8F3] sm:text-4xl">{t.title}</h2>
            <p className="mt-2 max-w-2xl text-sm text-[#B9C8C0] sm:text-base">{t.subtitle}</p>
          </div>

          <div className="inline-flex self-start rounded-xl border border-[#264D41] bg-[#06241C] p-1">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewport === 'desktop' ? 'bg-[#C69749] text-[#06241C]' : 'text-[#B9C8C0]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>{t.desktop}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewport === 'mobile' ? 'bg-[#C69749] text-[#06241C]' : 'text-[#B9C8C0]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>{t.mobile}</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-5">
            {studies.map((cs, idx) => (
              <button
                key={cs.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-2xl border p-5 text-start transition ${
                  activeIdx === idx
                    ? 'border-[#C69749] bg-[#0D4A3A]'
                    : 'border-[#1E473B] bg-[#06241C] hover:border-[#2E5D4E]'
                }`}
              >
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#E2BA72]">{cs.region}</div>
                <div className="mt-1 font-serif text-lg font-bold text-[#FAF8F3]">{cs.name}</div>
                <p className="mt-2 text-xs leading-relaxed text-[#C7D4CD]">{cs.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cs.stack.map((tech) => (
                    <span key={tech} className="rounded-md bg-[#06241C] px-2 py-0.5 font-mono text-[10px] text-[#E2BA72]">
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            ))}

            <div className="mt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectPreset(active)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#C69749] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#06241C] transition hover:bg-[#E2BA72]"
              >
                <Layers className="h-4 w-4" />
                <span>{t.cloneBtn}</span>
              </button>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#2E5D4E] bg-[#06241C] px-4 py-3 text-xs font-semibold text-[#FAF8F3] transition hover:border-[#C69749]"
              >
                <span>{t.liveBtn}</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#C69749]" />
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center rounded-2xl border border-[#1E473B] bg-[#06241C] p-4 lg:col-span-7">
            <div
              className={`overflow-hidden rounded-xl border border-[#2E5D4E] bg-[#0B352A] transition-all duration-300 ${
                viewport === 'mobile' ? 'w-[320px] max-w-full' : 'w-full'
              }`}
            >
              <div className="flex items-center justify-between border-b border-[#1E473B] bg-[#082B22] px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C69749]" />
                  <span className="font-mono text-[11px] text-[#B9C8C0]">{active.hostParts.join('.')}</span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#E2BA72]">
                  <CheckCircle2 className="h-3 w-3" /> {active.metrics}
                </span>
              </div>
              <iframe
                src={liveUrl}
                title={active.name}
                className="h-[380px] w-full bg-[#FAF8F3]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
    }
    
