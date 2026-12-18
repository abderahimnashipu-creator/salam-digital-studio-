'use client';

import { Mail, MessageCircle, Globe } from 'lucide-react';
import { SalamLogo } from '@/components/SalamLogo';

import { useLanguage } from '@/lib/i18n';

const COPY = {
  en: {
    tagline: 'Institutional-grade web platforms, multilingual portals, and SaaS ecosystems engineered on zero-monthly-rent cloud architecture.',
    waLabel: 'WhatsApp Concierge',
    loc: 'Bamenda, Cameroon • Serving GCC, Europe & Global Partners',
  },
  fr: {
    tagline: 'Plateformes web institutionnelles, portails multilingues et écosystèmes SaaS conçus sur une architecture cloud sans loyer mensuel.',
    waLabel: 'Conciergerie WhatsApp',
    loc: 'Bamenda, Cameroun • Au service du Golfe (GCC), de l’Europe et du Monde',
  },
  ar: {
    tagline: 'منصات ويب مؤسسية وبوابات متعددة اللغات وأنظمة سحابية مصممة بدون إيجارات شهرية للخوادم.',
    waLabel: 'واتساب المباشر',
    loc: 'باميندا، الكاميرون • نخدم دول الخليج وأوروبا والشركاء حول العالم',
  },
  es: {
    tagline: 'Plataformas web institucionales, portales multilingües y ecosistemas SaaS diseñados sobre arquitectura cloud sin renta mensual.',
    waLabel: 'Conserje WhatsApp',
    loc: 'Bamenda, Camerún • Sirviendo al Golfo (GCC), Europa y Socios Globales',
  },
} as const;

export default function Footer() {
  const { lang } = useLanguage();
  const c = COPY[lang] || COPY.en;
  const waUrl = ['https:', '', ['wa', 'me'].join('.'), '237675557752'].join('/');
  const mailHref = ['mailto:', ['salamdigitalstudio3', ['gmail', 'com'].join('.')].join('@')].join('');

  return (
    <footer className="border-t border-[#C69749]/30 bg-[#06241C]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="max-w-md space-y-3">
          <SalamLogo />
          <p className="text-sm leading-relaxed text-[#FAF8F3]/80">{c.tagline}</p>
        </div>
        <div className="space-y-2.5 text-sm text-[#FAF8F3]/90">
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#E2BA72]">
            <MessageCircle className="h-4 w-4 text-[#E2BA72]" />
            <span>{c.waLabel}: +237 6 75 55 77 52</span>
          </a>
          <a href={mailHref} className="flex items-center gap-2 hover:text-[#E2BA72]">
            <Mail className="h-4 w-4 text-[#E2BA72]" />
            <span>salamdigitalstudio3@gmail.com</span>
          </a>
          <p className="flex items-center gap-2 text-[#FAF8F3]/75">
            <Globe className="h-4 w-4 text-[#E2BA72]" />
            <span>{c.loc}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
