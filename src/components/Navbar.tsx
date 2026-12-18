'use client';

import React from 'react';
import { SalamLogo } from './SalamLogo';
import { useLanguage, Lang } from '@/lib/i18n';
import { STUDIO_COPY } from '@/lib/translations';

const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'عربي' },
  { code: 'es', label: 'ES' },
];

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const t = STUDIO_COPY[lang].nav;

  return (
    <header className="sticky top-0 z-40 border-b border-[#1D4438] bg-[#06241C]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#" aria-label="Salam Digital Studio Home">
          <SalamLogo size={36} />
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#D6DFDA] md:flex">
          <a href="#work" className="transition hover:text-[#E2BA72]">{t.work}</a>
          <a href="#simulator" className="transition hover:text-[#E2BA72]">{t.simulator}</a>
          <a href="#capabilities" className="transition hover:text-[#E2BA72]">{t.capabilities}</a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center rounded-lg border border-[#264D41] bg-[#0B352A] p-0.5">
            {LANGS.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition ${
                  lang === item.code
                    ? 'bg-[#C69749] text-[#06241C]'
                    : 'text-[#B9C8C0] hover:text-[#FAF8F3]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <a
            href="#brief"
            className="hidden rounded-lg bg-[#C69749] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#06241C] transition hover:bg-[#E2BA72] sm:inline-block"
          >
            {t.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
