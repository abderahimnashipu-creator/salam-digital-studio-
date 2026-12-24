'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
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
  const router = useRouter();
  const [taps, setTaps] = useState(0);

  const handleSecretTap = (e: React.MouseEvent) => {
    e.preventDefault();
    const next = taps + 1;
    if (next >= 5) {
      setTaps(0);
      router.push('/admin');
    } else {
      setTaps(next);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E4F41] bg-[#0A362B]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#" onClick={handleSecretTap} aria-label="Salam Digital Studio">
          <SalamLogo size={38} />
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#E8EFEA] md:flex">
          <a href="#work" className="transition hover:text-[#E2BA72]">{t.work}</a>
          <a href="#simulator" className="transition hover:text-[#E2BA72]">{t.simulator}</a>
          <a href="#capabilities" className="transition hover:text-[#E2BA72]">{t.capabilities}</a>
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center rounded-lg border border-[#2A6252] bg-[#072920] p-0.5">
            {LANGS.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition ${
                  lang === item.code ? 'bg-[#C69749] text-[#072920]' : 'text-[#C7D4CD] hover:text-[#FAF8F3]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <nav className="flex items-center justify-around border-t border-[#163F34] bg-[#082D24] px-3 py-2 text-xs font-semibold text-[#E8EFEA] md:hidden">
        <a href="#work" className="py-0.5 transition active:text-[#E2BA72]">{t.work}</a>
        <a href="#simulator" className="py-0.5 transition active:text-[#E2BA72]">{t.simulator}</a>
        <a href="#capabilities" className="py-0.5 transition active:text-[#E2BA72]">{t.capabilities}</a>
      </nav>
    </header>
  );
}
