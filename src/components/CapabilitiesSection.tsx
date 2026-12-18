'use client';

import React from 'react';
import { Globe2, Shield, SmartphoneNfc, Briefcase, ServerOff, Sparkles } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

const CAPABILITIES = [
  {
    icon: Globe2,
    title: '4 Languages & True Arabic RTL',
    desc: 'Your website switches effortlessly between English, French, Spanish, and right-to-left Arabic—helping you win clients across Dubai, Europe, and Africa.',
  },
  {
    icon: ServerOff,
    title: '$0/Month Cloud Hosting',
    desc: 'We build on modern global cloud infrastructure so you never pay expensive monthly server rent or slow website maintenance fees.',
  },
  {
    icon: Briefcase,
    title: 'Trusted Agency Partner',
    desc: 'We work quietly behind the scenes with branding and marketing agencies in Dubai, London, and Paris to deliver complete platforms in 3–10 days.',
  },
  {
    icon: SmartphoneNfc,
    title: 'Manage Everything From Your Phone',
    desc: 'Update case studies, publish articles, and reply to client inquiries directly from your smartphone with built-in automatic translation.',
  },
  {
    icon: Shield,
    title: 'Bank-Grade Security & Custom Portals',
    desc: 'Protected client databases, instant WhatsApp booking flows, certificate verification portals, and custom interactive calculators.',
  },
  {
    icon: Sparkles,
    title: 'Instant Loading Worldwide',
    desc: 'Engineered for 99/100 speed scores so your pages open in under a second on both mobile data and office Wi-Fi anywhere in the world.',
  },
];

export function CapabilitiesSection() {
  const { lang } = useLanguage();

  const heading =
    lang === 'fr' ? 'Pourquoi les Leaders Choisissent Notre Studio' :
    lang === 'ar' ? 'لماذا تختار المؤسسات العالمية استوديو سلام' :
    lang === 'es' ? 'Por Qué Líderes Globales Eligen Nuestro Estudio' :
    'Why Global Leaders & Agencies Choose Our Studio';

  return (
    <section id="capabilities" className="border-b border-[#1D4438] bg-[#082B22] py-16 sm:py-24 text-[#FAF8F3]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C69749]">
          SALAM DIGITAL STUDIO • ADVANTAGE
        </div>
        <h2 className="mt-2 font-serif text-3xl font-bold text-[#FAF8F3] sm:text-4xl">{heading}</h2>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-2xl border border-[#1E473B] bg-[#06241C] p-6 transition hover:border-[#C69749]">
                <div className="inline-flex rounded-xl border border-[#2E5D4E] bg-[#0D4A3A] p-3 text-[#E2BA72]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-[#FAF8F3]">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#D6DFDA]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
