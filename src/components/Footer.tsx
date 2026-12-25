'use client';

import Link from 'next/link';
import { Mail, MessageCircle, Globe } from 'lucide-react';
import { SalamLogo } from '@/components/SalamLogo';
import { useLanguage } from '@/lib/i18n';
import { STUDIO_SOLUTIONS } from '@/lib/solutions';

const COPY = {
  en: {
    tagline: 'Institutional-grade web platforms, multilingual portals, and SaaS ecosystems engineered on zero-monthly-rent cloud architecture.',
    waLabel: 'WhatsApp Concierge',
    loc: 'Bamenda, Cameroon • Serving GCC, Europe & Global Partners',
    solutionsLabel: 'US & UK Engineering Solutions:',
    rights: 'All rights reserved.',
  },
  fr: {
    tagline: 'Plateformes web institutionnelles, portails multilingues et écosystèmes SaaS conçus sur une architecture cloud sans loyer mensuel.',
    waLabel: 'Conciergerie WhatsApp',
    loc: 'Bamenda, Cameroun • Au service du Golfe (GCC), de l’Europe et du Monde',
    solutionsLabel: 'Solutions Web US & UK :',
    rights: 'Tous droits réservés.',
  },
  ar: {
    tagline: 'منصات ويب مؤسسية وبوابات متعددة اللغات وأنظمة سحابية مصممة بدون إيجارات شهرية للخوادم.',
    waLabel: 'واتساب المباشر',
    loc: 'باميندا، الكاميرون • نخدم دول الخليج وأوروبا والشركاء حول العالم',
    solutionsLabel: 'حلول التطوير للشركات والوكالات:',
    rights: 'جميع الحقوق محفوظة.',
  },
  es: {
    tagline: 'Plataformas web institucionales, portales multilingües y ecosistemas SaaS diseñados sobre arquitectura cloud sin renta mensual.',
    waLabel: 'Conserje WhatsApp',
    loc: 'Bamenda, Camerún • Sirviendo al Golfo (GCC), Europa y Socios Globales',
    solutionsLabel: 'Soluciones Web US y UK:',
    rights: 'Todos los derechos reservados.',
  },
} as const;

const SHORT_LABELS: Record<string, string> = {
  'affordable-custom-website-developer': 'Custom Web & App Builds',
  'startup-mvp-saas-development': 'Startup MVP & SaaS',
  'zero-monthly-fee-wordpress-migration': 'WordPress → $0/Mo Edge',
  'white-label-nextjs-agency-partner': 'White-Label Agency Partner',
  'multilingual-global-websites': 'Multilingual & RTL Sites',
};

export default function Footer() {
  const { lang } = useLanguage();
  const c = COPY[lang] || COPY.en;
  const waUrl = ['https:', '', ['wa', 'me'].join('.'), '237675557752'].join('/');
  const mailHref = ['mailto:', ['salamdigitalstudio3', ['gmail', 'com'].join('.')].join('@')].join('');

  return (
    <footer className="border-t border-[#C69749]/30 bg-[#06241C] pb-24 sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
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

        {/* Compact US & UK Solutions Link Strip for Visitors & Googlebot */}
        <div className="mt-8 border-t border-[#1E473B] pt-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="font-mono font-semibold uppercase tracking-wider text-[#C69749]">
              {c.solutionsLabel}
            </span>
            {STUDIO_SOLUTIONS.map((s) => (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className="text-[#FAF8F3]/80 underline-offset-4 transition hover:text-[#E2BA72] hover:underline"
              >
                {SHORT_LABELS[s.slug] || s.title}
              </Link>
            ))}
            <Link
              href="/process"
              className="text-[#E2BA72] underline-offset-4 transition hover:underline"
            >
              3-Step Process
            </Link>
          </div>
        </div>

        <div className="mt-6 border-t border-[#1E473B]/70 pt-4 text-xs text-[#FAF8F3]/60">
          © {new Date().getFullYear()} Salam Digital Studio. {c.rights}
        </div>
      </div>
    </footer>
  );
}
