'use client';

import React from 'react';
import { Globe2, Shield, SmartphoneNfc, Briefcase, ServerOff, Sparkles } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

const CAPABILITIES = [
  {
    icon: Globe2,
    title: 'Native 4-Language & RTL Architecture',
    desc: 'Seamless English, French, Spanish, and true right-to-left Arabic mirroring engineered from the layout root—not bolted on with broken plugins.',
  },
  {
    icon: ServerOff,
    title: '$0/Month Cloud Infrastructure',
    desc: 'Deployed on global edge networks with modern serverless databases—eliminating recurring monthly hosting rent and legacy maintenance bloat.',
  },
  {
    icon: Briefcase,
    title: 'Confidential White-Label Execution',
    desc: 'We partner behind the scenes with branding, UI/UX, and growth agencies in Dubai, London, and Paris to deliver production builds in 3–10 days.',
  },
  {
    icon: SmartphoneNfc,
    title: 'Mobile-First Executive CMS',
    desc: 'Publish articles, update case studies, and manage client leads from any smartphone with built-in AI translation and image optimization.',
  },
  {
    icon: Shield,
    title: 'Row-Level Security & Custom Portals',
    desc: 'Institutional data protection, public certificate verification registries, interactive calculators, and real-time multi-user dashboards.',
  },
  {
    icon: Sparkles,
    title: 'Sub-Second Edge Performance',
    desc: 'Hand-crafted Next.js and React architecture achieving 99/100 Lighthouse performance for instant loading across GCC, European, and African networks.',
  },
];

export function CapabilitiesSection() {
  const { lang } = useLanguage();

  const heading =
    lang === 'fr' ? 'Ingénierie & Partenariat Marque Blanche' :
    lang === 'ar' ? 'الهندسة المؤسسية وشراكة الوكالة البيضاء' :
    lang === 'es' ? 'Ingeniería Institucional y Marca Blanca' :
    'Institutional Engineering & White-Label Execution';

  return (
    <section id="capabilities" className="border-b border-[#1D4438] bg-[#082B22] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C69749]">
          SALAM DIGITAL STUDIO • CAPABILITIES
        </div>
        <h2 className="mt-2 font-serif text-2xl font-bold text-[#FAF8F3] sm:text-4xl">{heading}</h2>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-2xl border border-[#1E473B] bg-[#06241C] p-6 transition hover:border-[#C69749]">
                <div className="inline-flex rounded-xl border border-[#2E5D4E] bg-[#0D4A3A] p-2.5 text-[#E2BA72]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-[#FAF8F3]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B9C8C0]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
  
