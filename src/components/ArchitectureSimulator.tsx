'use client';

import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

const DATA = {
  en: {
    eyebrow: 'INTERACTIVE PROJECT CONFIGURATOR',
    heading: 'Customize Your Website & Auto-Fill Your Request',
    sub: 'Choose your industry, features, and languages to see your cloud hosting savings and automatically prepare your project brief.',
    s1: '1. CHOOSE YOUR BUSINESS TYPE',
    s2: '2. SELECT FEATURES YOU NEED',
    s3: '3. SELECT CUSTOMER LANGUAGES',
    types: ['Institutional Advisory / Consulting', 'High-Ticket Clinic / Service Brand', 'Full-Stack EdTech / SaaS Platform', 'White-Label Boutique Agency Partner'],
    features: ['Custom Mobile Admin CMS', 'Auto-Translation Engine (EN/FR/AR/ES)', 'WhatsApp Concierge & Booking Dispatch', 'Public /verify Certificate Registry', 'Interactive ROI / Pricing Calculator', 'Offline-First PWA & Edge Caching'],
    langs: ['English (EN)', 'French (FR)', 'Arabic RTL (AR)', 'Spanish (ES)'],
    savedLbl: '3-Year Hosting Fees Saved',
    speedLbl: 'Global Page Speed',
    daysLbl: 'Estimated Delivery',
    daysVal: 'Days',
    cta: 'Auto-Fill My Project Request Below ↓',
    briefPrefix: 'Selected Scope:',
  },
  fr: {
    eyebrow: 'CONFIGURATEUR DE PROJET INTERACTIF',
    heading: 'Personnalisez Votre Site & Pré-Remplissez Votre Demande',
    sub: 'Choisissez votre secteur, vos fonctionnalités et vos langues pour estimer vos économies d’hébergement et préparer votre brief.',
    s1: '1. CHOISISSEZ VOTRE SECTEUR D’ACTIVITÉ',
    s2: '2. SÉLECTIONNEZ VOS FONCTIONNALITÉS',
    s3: '3. LANGUES DE VOS CLIENTS',
    types: ['Cabinet de Conseil / Finance & Juridique', 'Clinique Privée / Marque de Service Premium', 'Plateforme EdTech / SaaS Complète', 'Partenaire Agence en Marque Blanche'],
    features: ['CMS Admin Mobile Sur Mesure', 'Moteur de Traduction Auto (EN/FR/AR/ES)', 'Conciergerie WhatsApp & Prise de RDV', 'Registre Public /verify de Certificats', 'Calculateur Interactif ROI / Tarifs', 'PWA Hors-Ligne & Cache Mondial'],
    langs: ['Anglais (EN)', 'Français (FR)', 'Arabe RTL (AR)', 'Espagnol (ES)'],
    savedLbl: 'Frais d’Hébergement Économisés (3 Ans)',
    speedLbl: 'Vitesse Mondiale',
    daysLbl: 'Livraison Estimée',
    daysVal: 'Jours',
    cta: 'Pré-Remplir Ma Demande Ci-Dessous ↓',
    briefPrefix: 'Configuration choisie :',
  },
  ar: {
    eyebrow: 'أداة تخطيط المشروع التفاعلية',
    heading: 'خصّص موقعك واملأ طلبك تلقائياً',
    sub: 'اختر مجال عملك والمميزات واللغات لمعرفة التوفير في الاستضافة وتجهيز ملخص مشروعك تلقائياً.',
    s1: '١. اختر نوع نشاطك التجاري',
    s2: '٢. اختر المميزات المطلوبة',
    s3: '٣. لغات عملائك المستهدفين',
    types: ['شركة استشارات / مالية وقانونية', 'عيادة طبية متخصصة / علامة خدمات راقية', 'منصة تعليمية / برمجيات سحابية متكاملة', 'شريك تقني للوكالات الإبداعية'],
    features: ['لوحة تحكم كاملة من الهاتف', 'محرك ترجمة تلقائية (٤ لغات)', 'حجز واستقبال العملاء عبر واتساب', 'بوابة تحقق عامة من الشهادات', 'حاسبة أسعار وعوائد تفاعلية', 'تطبيق سريع يعمل بدون إنترنت'],
    langs: ['الإنجليزية (EN)', 'الفرنسية (FR)', 'العربية RTL (AR)', 'الإسبانية (ES)'],
    savedLbl: 'توفير رسوم الاستضافة (٣ سنوات)',
    speedLbl: 'سرعة التصفح العالمية',
    daysLbl: 'مدة التسليم المتوقعة',
    daysVal: 'أيام',
    cta: 'تعبئة طلبي تلقائياً في الأسفل ↓',
    briefPrefix: 'المواصفات المختارة:',
  },

    es: {
    eyebrow: 'CONFIGURADOR INTERACTIVO DE PROYECTO',
    heading: 'Personaliza Tu Web y Rellena Tu Solicitud',
    sub: 'Elige tu industria, funciones e idiomas para ver tu ahorro en alojamiento cloud y preparar tu propuesta automáticamente.',
    s1: '1. ELIGE TU TIPO DE NEGOCIO',
    s2: '2. SELECCIONA LAS FUNCIONES',
    s3: '3. IDIOMAS DE TUS CLIENTES',
    types: ['Consultoría Institucional / Asesoría', 'Clínica Privada / Marca de Servicios', 'Plataforma EdTech / SaaS Completa', 'Socio Marca Blanca para Agencias'],
    features: ['CMS Móvil de Administración', 'Motor de Traducción Auto (EN/FR/AR/ES)', 'Conserje WhatsApp y Reservas', 'Registro Público /verify de Certificados', 'Calculadora Interactiva de Precios / ROI', 'PWA Offline y Caché Global'],
    langs: ['Inglés (EN)', 'Francés (FR)', 'Árabe RTL (AR)', 'Español (ES)'],
    savedLbl: 'Ahorro en Alojamiento (3 Años)',
    speedLbl: 'Velocidad Global',
    daysLbl: 'Entrega Estimada',
    daysVal: 'Días',
    cta: 'Rellenar Mi Solicitud Abajo ↓',
    briefPrefix: 'Alcance seleccionado:',
  },
} as const;

export default function ArchitectureSimulator({ onApplyPreset }: { onApplyPreset?: (preset: any) => void }) {
  const { lang } = useLanguage();
  const c = DATA[lang] || DATA.en;
  const [typeIdx, setTypeIdx] = useState(0);
  const [featIdxs, setFeatIdxs] = useState<number[]>([0, 1, 2]);
  const [langIdxs, setLangIdxs] = useState<number[]>([0, 2]);

  const toggleIdx = (list: number[], setList: (v: number[]) => void, idx: number) => {
    if (list.includes(idx)) {
      if (list.length > 1) setList(list.filter((i) => i !== idx));
    } else setList([...list, idx]);
  };

  const saved = (5400 + featIdxs.length * 720 + langIdxs.length * 810).toLocaleString('en-US');
  const days = featIdxs.length >= 4 || typeIdx === 2 ? '6–10' : '3–6';

  const handleAutoFill = () => {
    const selectedType = c.types[typeIdx];
    const selectedFeats = featIdxs.map((i) => c.features[i]);
    const selectedLangs = langIdxs.map((i) => c.langs[i]);
    onApplyPreset?.({
      track: selectedType,
      features: selectedFeats,
      languages: selectedLangs,
      savings: `$${saved}`,
      sourceLabel: selectedType,
      detailsText: `${c.briefPrefix} ${selectedType}\nFeatures: ${selectedFeats.join(', ')}\nLanguages: ${selectedLangs.join(', ')}`,
    });
    document.getElementById('brief')?.scrollIntoView({ behavior: 'smooth' });
  };


  return (
    <section id="builder" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E2BA72]">{c.eyebrow}</p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-[#FAF8F3] sm:text-4xl">{c.heading}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-[#FAF8F3]/80">{c.sub}</p>
      </div>
      <div className="salam-glass-card rounded-3xl p-6 shadow-2xl sm:p-8">
        <p className="text-xs font-bold tracking-widest text-[#E2BA72]">{c.s1}</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {c.types.map((label, i) => (
            <button key={label} type="button" onClick={() => setTypeIdx(i)} className={`rounded-xl border px-4 py-3.5 text-start text-base font-medium transition ${typeIdx === i ? 'border-[#E2BA72] bg-[#0D4A3A]/85 text-[#FAF8F3]' : 'border-[#C69749]/25 bg-[#06241C]/60 text-[#FAF8F3]/80 hover:border-[#C69749]/60'}`}>
              {label}
            </button>
          ))}
        </div>
        <p className="mt-7 text-xs font-bold tracking-widest text-[#E2BA72]">{c.s2}</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {c.features.map((label, i) => {
            const active = featIdxs.includes(i);
            return (
              <button key={label} type="button" onClick={() => toggleIdx(featIdxs, setFeatIdxs, i)} className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-start text-base transition ${active ? 'border-[#E2BA72] bg-[#0D4A3A]/85 text-[#FAF8F3]' : 'border-[#C69749]/25 bg-[#06241C]/60 text-[#FAF8F3]/75'}`}>
                <Check className={`h-4 w-4 shrink-0 ${active ? 'text-[#E2BA72]' : 'text-[#FAF8F3]/35'}`} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-7 text-xs font-bold tracking-widest text-[#E2BA72]">{c.s3}</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {c.langs.map((label, i) => {
            const active = langIdxs.includes(i);
            return (
              <button key={label} type="button" onClick={() => toggleIdx(langIdxs, setLangIdxs, i)} className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${active ? 'border-[#E2BA72] bg-[#C69749] text-[#06241C]' : 'border-[#C69749]/30 bg-[#06241C]/60 text-[#FAF8F3]/85'}`}>
                {label}
              </button>
            );
          })}
        </div>
        <div className="mt-8 grid gap-4 rounded-2xl border border-[#C69749]/30 bg-[#06241C]/75 p-5 sm:grid-cols-3">
          <div><p className="text-xs text-[#FAF8F3]/70">{c.savedLbl}</p><p className="mt-1 font-serif text-2xl font-bold text-[#E2BA72]">${saved}</p></div>
          <div><p className="text-xs text-[#FAF8F3]/70">{c.speedLbl}</p><p className="mt-1 font-serif text-2xl font-bold text-[#FAF8F3]">40ms Edge</p></div>
          <div><p className="text-xs text-[#FAF8F3]/70">{c.daysLbl}</p><p className="mt-1 font-serif text-2xl font-bold text-[#FAF8F3]">{days} {c.daysVal}</p></div>
        </div>
        <button type="button" onClick={handleAutoFill} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C69749] px-6 py-4 text-base font-bold text-[#06241C] shadow-lg transition hover:bg-[#E2BA72]">
          <Sparkles className="h-5 w-5" />
          <span>{c.cta}</span>
        </button>
      </div>
    </section>
  );
    }
                 
