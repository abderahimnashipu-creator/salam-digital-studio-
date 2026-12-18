'use client';

import React from 'react';
import { ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { STUDIO_COPY } from '@/lib/translations';

export function HeroSection() {
  const { lang } = useLanguage();
  const t = STUDIO_COPY[lang].hero;

  const stats = [
    { label: t.stat1Label, value: t.stat1Val },
    { label: t.stat2Label, value: t.stat2Val },
    { label: t.stat3Label, value: t.stat3Val },
  ];

  return (
    <section className="relative overflow-hidden border-b border-[#1D4438] salam-galaxy-bg py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#2E5D4E] bg-[#0D4A3A] px-3.5 py-1.5 font-mono text-xs font-medium tracking-wider text-[#E2BA72]">
          <Sparkles className="h-3.5 w-3.5 text-[#C69749]" />
          <span>{t.badge}</span>
        </div>

        <h1 className="mt-6 max-w-4xl font-serif text-3xl font-bold leading-tight tracking-tight text-[#FAF8F3] sm:text-5xl lg:text-6xl">
          {t.title}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D6DFDA] sm:text-lg">
          {t.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
            href="#builder"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C69749] px-6 py-3.5 text-sm font-bold text-[#06241C] transition hover:bg-[#E2BA72]"
          >

            <span>{t.primaryBtn}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-xl border border-[#2E5D4E] bg-[#0B352A] px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] transition hover:border-[#C69749]"
          >
            <ShieldCheck className="h-4 w-4 text-[#C69749]" />
            <span>{t.secondaryBtn}</span>
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-[#1E473B] bg-[#0B352A] p-5">
              <div className="font-mono text-xs uppercase tracking-wider text-[#B9C8C0]">{s.label}</div>
              <div className="mt-1.5 font-serif text-2xl font-bold text-[#E2BA72] sm:text-3xl">{s.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
