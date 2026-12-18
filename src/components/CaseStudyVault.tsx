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
    name: 'Qantara Islamic Finance',
    region: 'Yaoundé • GCC Advisory',
    track: 'Multilingual Advisory & Client Portal',
    stack: ['Next.js', 'Supabase', 'EN/FR/AR RTL', 'Auto-Translate'],
    metrics: '99/100 Speed • $0/mo Hosting',
    summary: 'Trilingual advisory website with automatic French & Arabic translation, live market updates, and a mobile admin dashboard.',
    hostParts: ['qantara-web-three', 'vercel', 'app'],
  },
  {
    id: 'gcepass',
    name: 'GCE Pass Cameroon',
    region: 'Cameroon • Nationwide App',
    track: 'EdTech Exam & Study Platform',
    stack: ['Offline PWA', 'Live Rooms', 'Teacher Portal', 'Mobile Money'],
    metrics: '71+ Live Exams • Works Offline',
    summary: 'Fast exam preparation platform with interactive practice tests, live 5-player study groups, and instant teacher grading.',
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
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('mobile');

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
    <section id="work" className="border-b border-[#E5DEC9] bg-[#FAF8F3] py-14 sm:py-20 text-[#141A18]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0D4A3A]">{t.eyebrow}</div>
            <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#141A18] sm:text-4xl">{t.title}</h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#4A5550] sm:text-base">{t.subtitle}</p>
          </div>

          <div className="inline-flex self-start rounded-xl border border-[#D4CCB6] bg-[#EFECE3] p-1">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewport === 'desktop' ? 'bg-[#0D4A3A] text-[#FAF8F3]' : 'text-[#4A5550]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>{t.desktop}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewport === 'mobile' ? 'bg-[#0D4A3A] text-[#FAF8F3]' : 'text-[#4A5550]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>{t.mobile}</span>
            </button>
          </div>
        </div>

        {/* Horizontal Case Study Strip */}
        <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
          {studies.map((cs, idx) => (
            <button
              key={cs.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`min-w-[240px] shrink-0 rounded-2xl border p-4 text-start transition sm:min-w-[270px] ${
                activeIdx === idx
                  ? 'border-[#0D4A3A] bg-[#0D4A3A] text-[#FAF8F3] shadow-sm'
                  : 'border-[#DDD6C2] bg-[#FFFFFF] text-[#141A18] hover:border-[#0D4A3A]'
              }`}
            >
              <div className={`font-mono text-[10px] uppercase tracking-wider ${activeIdx === idx ? 'text-[#E2BA72]' : 'text-[#0D4A3A]'}`}>
                {cs.region}
              </div>
              <div className="mt-1 font-serif text-base font-bold">{cs.name}</div>
              <p className={`mt-1 line-clamp-2 text-xs ${activeIdx === idx ? 'text-[#D6DFDA]' : 'text-[#4A5550]'}`}>
                {cs.summary}
              </p>
            </button>
          ))}
        </div>

        {/* Immediate Live Preview Window Right Below */}
        <div className="mt-4 rounded-2xl border border-[#DDD6C2] bg-[#FFFFFF] p-4 shadow-sm">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {active.stack.map((tech) => (
                <span key={tech} className="rounded-md bg-[#EFECE3] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0D4A3A]">
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectPreset(active)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C69749] px-3.5 py-2 text-xs font-bold text-[#06241C] transition hover:bg-[#E2BA72]"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{t.cloneBtn}</span>
              </button>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#0D4A3A] px-3.5 py-2 text-xs font-semibold text-[#0D4A3A] transition hover:bg-[#0D4A3A] hover:text-[#FAF8F3]"
              >
                <span>{t.liveBtn}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex justify-center rounded-xl border border-[#E5DEC9] bg-[#F3EFE6] p-3">
            <div className={`overflow-hidden rounded-xl border border-[#CFC7B2] bg-[#FFFFFF] transition-all duration-300 ${viewport === 'mobile' ? 'w-[330px] max-w-full' : 'w-full'}`}>
              <div className="flex items-center justify-between border-b border-[#E5DEC9] bg-[#FAF8F3] px-3 py-2">
                <span className="font-mono text-[11px] font-medium text-[#141A18]">{active.hostParts.join('.')}</span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#0D4A3A]">
                  <CheckCircle2 className="h-3 w-3" /> {active.metrics}
                </span>
              </div>
              <iframe src={liveUrl} title={active.name} className="h-[390px] w-full bg-[#FAF8F3]" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
              }
      
