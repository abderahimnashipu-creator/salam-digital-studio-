'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Monitor, Smartphone, ExternalLink, Layers, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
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
  const [paused, setPaused] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);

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
    const goTo = (idx: number) => {
    const next = (idx + studies.length) % studies.length;
    setActiveIdx(next);
    const el = stripRef.current;
    if (el && el.children[next]) {
      (el.children[next] as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  useEffect(() => {
    if (paused || studies.length <= 1) return;
    const timer = setInterval(() => {
      goTo(activeIdx + 1);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIdx, paused, studies.length]);

  const active = studies[activeIdx] || studies[0];
  const liveUrl = ['https:', '', active.hostParts.join('.')].join('/');

  return (
    <section
      id="work"
      onMouseEnter={() => setPaused(true)}
      onTouchStart={() => setPaused(true)}
      className="border-b border-[#1D4438] bg-[#082B22] py-16 sm:py-24 text-[#FAF8F3]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C69749]">{t.eyebrow}</div>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#FAF8F3] sm:text-4xl">{t.title}</h2>
            <p className="mt-2 max-w-2xl text-base text-[#C7D4CD]">{t.subtitle}</p>
          </div>

          <div className="flex items-center gap-2 self-start">
            <div className="inline-flex rounded-xl border border-[#264D41] bg-[#06241C] p-1">
              <button type="button" onClick={() => setViewport('desktop')} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${viewport === 'desktop' ? 'bg-[#C69749] text-[#06241C]' : 'text-[#B9C8C0]'}`}>
                <Monitor className="h-3.5 w-3.5" />
                <span>{t.desktop}</span>
              </button>
              <button type="button" onClick={() => setViewport('mobile')} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${viewport === 'mobile' ? 'bg-[#C69749] text-[#06241C]' : 'text-[#B9C8C0]'}`}>
                <Smartphone className="h-3.5 w-3.5" />
                <span>{t.mobile}</span>
              </button>
            </div>

            <button type="button" onClick={() => { setPaused(true); goTo(activeIdx - 1); }} aria-label="Previous project" className="rounded-xl border border-[#264D41] bg-[#06241C] p-2.5 text-[#E2BA72] hover:border-[#C69749]">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => { setPaused(true); goTo(activeIdx + 1); }} aria-label="Next project" className="rounded-xl border border-[#264D41] bg-[#06241C] p-2.5 text-[#E2BA72] hover:border-[#C69749]">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div ref={stripRef} className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
          {studies.map((cs, idx) => (
            <button
              key={cs.id}
              type="button"
              onClick={() => { setPaused(true); goTo(idx); }}
              className={`w-full shrink-0 snap-center rounded-2xl border p-5 text-start transition sm:w-[48%] ${
                activeIdx === idx ? 'border-[#C69749] bg-[#0D4A3A]' : 'border-[#1E473B] bg-[#06241C] hover:border-[#2E5D4E]'
              }`}
            >
              <div className="font-mono text-xs uppercase tracking-wider text-[#E2BA72]">{cs.region}</div>
              <div className="mt-1 font-serif text-xl font-bold text-[#FAF8F3]">{cs.name}</div>
              <p className="mt-2 text-sm leading-relaxed text-[#D6DFDA]">{cs.summary}</p>
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-[#1E473B] bg-[#06241C] p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {active.stack.map((tech) => (
                <span key={tech} className="rounded-md bg-[#0D4A3A] px-2.5 py-1 font-mono text-xs text-[#E2BA72]">{tech}</span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => onSelectPreset(active)} className="inline-flex items-center gap-1.5 rounded-lg bg-[#C69749] px-4 py-2 text-xs font-bold text-[#06241C] hover:bg-[#E2BA72]">
                <Layers className="h-3.5 w-3.5" />
                <span>{t.cloneBtn}</span>
              </button>
              <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-[#2E5D4E] bg-[#0B352A] px-4 py-2 text-xs font-semibold text-[#FAF8F3] hover:border-[#C69749]">
                <span>{t.liveBtn}</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#C69749]" />
              </a>
            </div>
          </div>

          <div className="flex justify-center rounded-xl border border-[#1E473B] bg-[#082B22] p-3">
            <div className={`overflow-hidden rounded-xl border border-[#2E5D4E] bg-[#0B352A] transition-all duration-300 ${viewport === 'mobile' ? 'w-[330px] max-w-full' : 'w-full'}`}>
              <div className="flex items-center justify-between border-b border-[#1E473B] bg-[#06241C] px-3 py-2">
                <span className="font-mono text-xs text-[#B9C8C0]">{active.hostParts.join('.')}</span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-[#E2BA72]">
                  <CheckCircle2 className="h-3.5 w-3.5" /> {active.metrics}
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
                  
