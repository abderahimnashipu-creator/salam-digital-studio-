'use client';

import { useState } from 'react';
import { Globe, Server, Handshake, Smartphone, ShieldCheck, Zap, ArrowUpRight, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import Link from 'next/link';
import { STUDIO_SOLUTIONS } from '@/lib/solutions';

const CONTENT = {
  en: {
    eyebrow: 'SALAM DIGITAL STUDIO • ADVANTAGE',
    heading: 'Why Global Leaders & Agencies Choose Our Studio',
    cards: [
      { icon: Globe, title: '4 Languages & True Arabic RTL', desc: 'Your website switches effortlessly between English, French, Spanish, and right-to-left Arabic—helping you win clients across Dubai, Europe, and Africa.' },
      { icon: Server, title: '$0/Month Cloud Hosting', desc: 'We build on modern global cloud infrastructure so you never pay expensive monthly server rent or slow website maintenance fees.' },
      { icon: Handshake, title: 'Trusted Agency Partner', desc: 'We work quietly behind the scenes with branding and marketing agencies in Dubai, London, and Paris to deliver complete platforms in 3–10 days.' },
      { icon: Smartphone, title: 'Manage Everything From Your Phone', desc: 'Update case studies, publish articles, and reply to client inquiries directly from your smartphone with built-in automatic translation.' },
      { icon: ShieldCheck, title: 'Bank-Grade Security & Custom Portals', desc: 'Protected client databases, instant WhatsApp booking flows, certificate verification portals, and custom interactive calculators.' },
      { icon: Zap, title: 'Instant Loading Worldwide', desc: 'Engineered for 99/100 speed scores so your pages open in under a second on both mobile data and office Wi-Fi anywhere in the world.' },
    ],
  },
  fr: {
    eyebrow: 'SALAM DIGITAL STUDIO • AVANTAGES',
    heading: 'Pourquoi les Leaders et Agences Choisissent Notre Studio',
    cards: [
      { icon: Globe, title: '4 Langues & Arabe RTL Authentique', desc: 'Votre site bascule instantanément entre anglais, français, espagnol et arabe de droite à gauche pour conquérir Dubaï, l’Europe et l’Afrique.' },
      { icon: Server, title: 'Hébergement Cloud à 0 $/Mois', desc: 'Nous déployons sur une infrastructure cloud mondiale moderne : aucun loyer serveur mensuel ni frais de maintenance lents.' },
      { icon: Handshake, title: 'Partenaire d’Agence de Confiance', desc: 'Nous collaborons en marque blanche avec des agences à Dubaï, Londres et Paris pour livrer des plateformes complètes en 3 à 10 jours.' },
      { icon: Smartphone, title: 'Tout Gérer Depuis Votre Téléphone', desc: 'Publiez des études de cas, des articles et répondez aux demandes clients depuis votre smartphone avec traduction automatique intégrée.' },
      { icon: ShieldCheck, title: 'Sécurité Bancaire & Portails Sur Mesure', desc: 'Bases de données protégées, réservations WhatsApp instantanées, registres de vérification de certificats et calculateurs interactifs.' },
      { icon: Zap, title: 'Chargement Instantané Partout', desc: 'Conçu pour un score de vitesse de 99/100 afin que vos pages s’ouvrent en moins d’une seconde sur mobile comme au bureau.' },
    ],
  },
  ar: {
    eyebrow: 'استوديو سلام الرقمي • المزايا',
    heading: 'لماذا تختار المؤسسات والوكالات العالمية استوديو سلام',
    cards: [
      { icon: Globe, title: '٤ لغات ودعم عربي كامل من اليمين لليسار', desc: 'يتنقل موقعك بسلاسة بين العربية والإنجليزية والفرنسية والإسبانية لجذب العملاء في دبي وأوروبا وأفريقيا.' },
      { icon: Server, title: 'استضافة سحابية بتكلفة ٠ دولار شهرياً', desc: 'نبني منصتك على بنية سحابية عالمية حديثة حتى لا تدفع إيجارات خوادم شهرية باهظة أو رسوم صيانة بطيئة.' },
      { icon: Handshake, title: 'شريك تقني موثوق للوكالات', desc: 'نعمل خلف الكواليس مع وكالات التسويق والعلامات التجارية في دبي ولندن وباريس لتسليم منصات متكاملة خلال ٣ إلى ١٠ أيام.' },
      { icon: Smartphone, title: 'إدارة كاملة من هاتفك الذكي', desc: 'حدّث أعمالك، وانشر المقالات، وردّ على استفسارات العملاء مباشرة من هاتفك مع ترجمة فورية مدمجة.' },
      { icon: ShieldCheck, title: 'أمان عالي المستوى وبوابات مخصصة', desc: 'قواعد بيانات محمية، وحجز فوري عبر واتساب، وبوابات التحقق من الشهادات، وحاسبات تفاعلية مخصصة.' },
      { icon: Zap, title: 'سرعة تحميل فورية حول العالم', desc: 'مصمم لتحقيق سرعة ٩٩/١٠٠ لتفتح صفحاتك في أقل من ثانية عبر بيانات الهاتف أو الواي فاي في أي مكان.' },
    ],
  },
  es: {
    eyebrow: 'SALAM DIGITAL STUDIO • VENTAJAS',
    heading: 'Por Qué Líderes y Agencias Globales Eligen Nuestro Estudio',
    cards: [
      { icon: Globe, title: '4 Idiomas y Árabe RTL Real', desc: 'Tu web cambia al instante entre inglés, francés, español y árabe de derecha a izquierda para ganar clientes en Dubái, Europa y África.' },
      { icon: Server, title: 'Alojamiento Cloud a $0/Mes', desc: 'Construimos sobre infraestructura cloud global moderna para que nunca pagues alquileres mensuales de servidores ni mantenimiento lento.' },
      { icon: Handshake, title: 'Socio Confiable para Agencias', desc: 'Trabajamos en marca blanca con agencias en Dubái, Londres y París para entregar plataformas completas en 3 a 10 días.' },
      { icon: Smartphone, title: 'Gestiona Todo Desde Tu Móvil', desc: 'Actualiza casos de éxito, publica artículos y responde consultas directamente desde tu teléfono con traducción automática.' },
      { icon: ShieldCheck, title: 'Seguridad Bancaria y Portales a Medida', desc: 'Bases de datos protegidas, flujos de reserva por WhatsApp, portales de verificación de certificados y calculadoras interactivas.' },
      { icon: Zap, title: 'Carga Instantánea en Todo el Mundo', desc: 'Optimizado para velocidad 99/100 para que tus páginas abran en menos de un segundo en datos móviles o Wi-Fi.' },
    ],
  },
} as const;

export default function CapabilitiesSection() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang] || CONTENT.en;
  const [showTracks, setShowTracks] = useState(false);

  return (
    <section id="capabilities" className="scroll-mt-28 mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E2BA72]">{copy.eyebrow}</p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-[#FAF8F3] sm:text-4xl">{copy.heading}</h2>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {copy.cards.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="salam-glass-card rounded-2xl p-6 shadow-xl transition hover:border-[#E2BA72]">
            <div className="mb-4 inline-flex rounded-xl border border-[#C69749]/40 bg-[#0D4A3A]/70 p-3 text-[#E2BA72]">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#FAF8F3]">{title}</h3>
            <p className="mt-2.5 text-base leading-relaxed text-[#FAF8F3]/85">{desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/process"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#C69749] bg-[#0B352A] px-6 py-3.5 text-sm font-bold text-[#E2BA72] transition hover:bg-[#0D4A3A] hover:text-[#FAF8F3] sm:w-auto"
        >
          <span>{lang === 'fr' ? 'Voir Notre Processus & Comparatif Cloud' : lang === 'ar' ? 'شاهد خطوات التسليم ومقارنة الاستضافة' : lang === 'es' ? 'Ver Proceso y Comparativa Cloud' : 'See Our 3-Step Delivery & Cloud Benchmark'}</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>

        <button
          type="button"
          onClick={() => setShowTracks((prev) => !prev)}
          aria-expanded={showTracks}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#2E5D4E] bg-[#06241C] px-6 py-3.5 text-sm font-bold text-[#FAF8F3] transition hover:border-[#C69749] hover:text-[#E2BA72] sm:w-auto"
        >
          <span>{lang === 'fr' ? 'Solutions Sur Mesure (US & UK)' : lang === 'ar' ? 'حلول مخصصة للشركات والوكالات' : lang === 'es' ? 'Soluciones a Medida (US y UK)' : 'Explore US & UK Solutions'}</span>
          <ChevronDown className={`h-4 w-4 text-[#C69749] transition-transform duration-300 ${showTracks ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Always in DOM for Googlebot link equity; smoothly expands on tap */}
      <div
        className={`mx-auto mt-4 max-w-4xl overflow-hidden transition-all duration-300 ${
          showTracks ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="grid grid-cols-1 gap-2.5 rounded-2xl border border-[#1E473B] bg-[#0B352A]/90 p-4 sm:grid-cols-2">
          {STUDIO_SOLUTIONS.map((s) => (
            <Link
              key={s.slug}
              href={`/solutions/${s.slug}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#264D41] bg-[#06241C] px-4 py-3 text-left transition hover:border-[#C69749]"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#C69749]">
                  {s.deliveryDays} • $0/Mo Hosting
                </div>
                <div className="mt-0.5 text-xs font-bold text-[#FAF8F3] sm:text-sm">{s.title}</div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#E2BA72]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
