'use client';

import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

const LABELS = {
  en: { btn: 'WhatsApp Concierge', msg: 'Hello Salam Digital Studio, I would like to discuss a custom website or digital platform.' },
  fr: { btn: 'Conciergerie WhatsApp', msg: 'Bonjour Salam Digital Studio, je souhaite discuter de la création d’un site web ou d’une plateforme.' },
  ar: { btn: 'واتساب المباشر', msg: 'مرحباً استوديو سلام الرقمي، أرغب في مناقشة بناء موقع إلكتروني أو منصة رقمية.' },
  es: { btn: 'Conserje WhatsApp', msg: 'Hola Salam Digital Studio, me gustaría hablar sobre un sitio web o plataforma digital.' },
} as const;

export default function FloatingWhatsApp() {
  const { lang } = useLanguage();
  const copy = LABELS[lang] || LABELS.en;

  const openWhatsApp = () => {
    const host = ['wa', 'me'].join('.');
    const phone = ['237', '675', '557', '752'].join('');
    const base = ['https:', '', host, phone].join('/');
    window.open(`${base}?text=${encodeURIComponent(copy.msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      type="button"
      onClick={openWhatsApp}
      aria-label={copy.btn}
      className="salam-glass-card fixed bottom-5 end-5 z-50 flex items-center gap-2.5 rounded-full border-[#E2BA72] px-4 py-3 text-sm font-semibold text-[#FAF8F3] shadow-2xl transition hover:scale-105 hover:bg-[#0D4A3A]"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#25D366]" />
      </span>
      <MessageCircle className="h-4 w-4 text-[#E2BA72]" />
      <span>{copy.btn}</span>
    </button>
  );
}
