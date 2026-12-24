'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import GalaxyBackground from '@/components/GalaxyBackground';
import { Navbar } from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/lib/i18n';

const PROCESS_COPY = {
  en: {
    back: 'Back to Studio Home',
    eyebrow: 'TRANSPARENT DELIVERY & EDGE ARCHITECTURE',
    title: 'Zero-Risk 3-Step Delivery & Zero-Rent Cloud Benchmark',
    subtitle: 'See your live website working on your phone before paying anything—then own 100% of your fast cloud infrastructure with $0/month studio hosting fees.',
    timelineTitle: 'How We Deliver in 3 to 10 Days',
    steps: [
      { num: '01', days: 'Days 1–2', fee: '$0 Upfront', name: 'Live Interactive Preview', desc: 'We engineer and deploy a live working preview on global edge cloud. Test the speed, design, and Arabic/French switching directly on your phone before paying a single franc or dollar.' },
      { num: '02', days: 'Days 3–7', fee: '50% Milestone', name: 'Full Database, Auto-Translate & Mobile CMS', desc: 'Once you approve the live preview, you fund the 50% build milestone. We wire up your protected database, 4-language auto-translation, WhatsApp booking dispatch, and phone admin dashboard.' },
      { num: '03', days: 'Launch Day', fee: 'Final 50%', name: 'Custom Domain & 100% Ownership Handover', desc: 'We connect your official domain with SSL, verify 99/100 speed, and hand over full ownership under your own cloud accounts—with 12 months of complimentary technical oversight included.' },
    ],
    benchTitle: 'Legacy Agency / WordPress vs. Salam Edge Stack',
    legacyTitle: 'Legacy WordPress & Agency Retainers',
    edgeTitle: 'Salam Digital Studio Edge Stack',
    rows: [
      { label: 'Monthly Hosting Cost', legacy: '$60 – $150/mo ($2,160–$5,400 / 3 yrs)', edge: '$0/mo Studio Hosting Fee (1st Year Managed)' },
      { label: 'Global Page Speed', legacy: '3.2s – 4.8s slow mobile load', edge: '< 0.5s instant load (99/100 Speed Score)' },
      { label: '4 Languages & Arabic RTL', legacy: 'Heavy paid plugins that break layouts', edge: 'Native EN / FR / AR (RTL) / ES engine' },
      { label: 'Security & Maintenance', legacy: 'Frequent plugin crashes & forced retainers', edge: 'Bank-grade cloud SSL & zero server patching' },
      { label: 'Account Ownership', legacy: 'Locked inside agency servers', edge: '100% client-owned domain & cloud accounts' },
    ],
    guaranteeTitle: 'Clear Hosting & Ownership Guarantee (No Lifetime Lock-In)',
    guaranteeBody: 'Your website runs on modern cloud free-tier infrastructure (Cloudflare Edge + Supabase) registered under your own accounts. You pay $0/month in studio hosting fees—only your annual domain renewal (~$12/yr). Complementary technical oversight is included for your first 12 months, after which you retain full independent ownership or can opt into an annual care plan.',
    cta: 'Configure Your Project Scope',
  },
  fr: {
    back: 'Retour à l’Accueil',
    eyebrow: 'LIVRAISON SANS RISQUE & ARCHITECTURE EDGE',
    title: 'Livraison en 3 Étapes & Comparatif Cloud Sans Loyer',
    subtitle: 'Testez votre site en direct sur votre téléphone avant de payer—puis possédez 100 % de votre infrastructure cloud rapide avec 0 $/mois de frais d’hébergement studio.',
    timelineTitle: 'Notre Processus en 3 à 10 Jours',
    steps: [
      { num: '01', days: 'Jours 1–2', fee: '0 $ d’Avance', name: 'Aperçu Interactif en Direct', desc: 'Nous déployons un aperçu fonctionnel sur le cloud mondial. Testez la vitesse, le design et le basculement arabe/français sur votre téléphone avant tout paiement.' },
      { num: '02', days: 'Jours 3–7', fee: 'Acompte 50 %', name: 'Base de Données, Traduction Auto & CMS Mobile', desc: 'Après validation de l’aperçu, vous réglez l’étape de 50 %. Nous connectons votre base de données sécurisée, la traduction 4 langues, WhatsApp et votre tableau de bord mobile.' },
      { num: '03', days: 'Lancement', fee: 'Solde 50 %', name: 'Domaine Officiel & Transfert 100 % Propriétaire', desc: 'Connexion de votre nom de domaine avec SSL, vérification de vitesse 99/100 et transfert complet sur vos propres comptes cloud—avec 12 mois de suivi technique offerts.' },
    ],
    benchTitle: 'Agence WordPress Classique vs. Architecture Salam Edge',
    legacyTitle: 'WordPress Classique & Forfaits Agence',
    edgeTitle: 'Architecture Salam Digital Studio',
    rows: [
      { label: 'Coût Mensuel Hébergement', legacy: '60 $ – 150 $/mois (2 160–5 400 $ / 3 ans)', edge: '0 $/mois Frais Studio (1re Année Gérée)' },
      { label: 'Vitesse Mondiale', legacy: '3,2s – 4,8s lent sur mobile', edge: '< 0,5s chargement instantané (Score 99/100)' },
      { label: '4 Langues & Arabe RTL', legacy: 'Extensions payantes instables', edge: 'Moteur natif EN / FR / AR (RTL) / ES' },
      { label: 'Sécurité & Maintenance', legacy: 'Failles plugins & contrats obligatoires', edge: 'SSL cloud bancaire sans maintenance serveur' },
      { label: 'Propriété des Comptes', legacy: 'Bloqué sur les serveurs de l’agence', edge: '100 % propriété client (domaine & cloud)' },
    ],
    guaranteeTitle: 'Garantie de Propriété & Hébergement Sans Engagement à Vie',
    guaranteeBody: 'Votre plateforme fonctionne sur une infrastructure cloud moderne (Cloudflare Edge + Supabase) enregistrée sous vos propres comptes. Vous payez 0 $/mois de frais studio—uniquement votre renouvellement annuel de domaine (~12 $/an). Le suivi technique est inclus pendant 12 mois, puis vous gardez une autonomie totale.',
    cta: 'Configurer Mon Projet',
  },
  ar: {
    back: 'العودة للرئيسية',
    eyebrow: 'تسليم بدون مخاطرة وبنية سحابية حديثة',
    title: 'خطوات التسليم الآمنة ومقارنة الاستضافة السحابية',
    subtitle: 'جرّب موقعك مباشرة على هاتفك قبل دفع أي مبلغ—ثم امتلك بنيتك السحابية بالكامل برسوم استضافة ٠ دولار شهرياً من الاستوديو.',
    timelineTitle: 'كيف ننجز مشروعك خلال ٣ إلى ١٠ أيام',
    steps: [
      { num: '01', days: 'اليوم ١–٢', fee: '٠$ مقدم', name: 'معاينة حية وتفاعلية', desc: 'نبني وننشر نسخة حية على السحابة العالمية لتجربة التصميم والسرعة واللغة العربية على هاتفك قبل دفع أي مبلغ.' },
      { num: '02', days: 'اليوم ٣–٧', fee: 'دفعة ٥٠٪', name: 'قاعدة البيانات والترجمة ولوحة التحكم', desc: 'بعد اعتمادك للمعاينة، تبدأ مرحلة التطوير الكامل بربط قاعدة البيانات والترجمة التلقائية والحجز عبر واتساب ولوحة تحكم الهاتف.' },
      { num: '03', days: 'يوم الإطلاق', fee: 'الـ ٥٠٪ الأخيرة', name: 'ربط النطاق وتسليم الملكية الكاملة', desc: 'نربط نطاقك الرسمي بشهادة أمان SSL ونضمن سرعة ٩٩/١٠٠ مع تسليم كامل الحسابات باسمك وإشراف تقني مجاني لمدة ١٢ شهراً.' },
    ],
    benchTitle: 'مقارنة مواقع ووردبريس التقليدية مع بنية سلام السحابية',
    legacyTitle: 'ووردبريس واشتراكات الوكالات التقليدية',
    edgeTitle: 'بنية استوديو سلام الرقمي السحابية',
    rows: [
      { label: 'تكلفة الاستضافة الشهرية', legacy: '٦٠ – ١٥٠$ شهرياً (حتى ٥,٤٠٠$ في ٣ سنوات)', edge: '٠$ رسوم استضافة من الاستوديو (إشراف سنة مجاناً)' },
      { label: 'سرعة التصفح العالمية', legacy: '٣.٢ – ٤.٨ ثوانٍ (بطيء على الهاتف)', edge: 'أقل من ٠.٥ ثانية (تقييم ٩٩/١٠٠)' },
      { label: '٤ لغات ودعم العربية RTL', legacy: 'إضافات ثقيلة تُفسد التنسيق العربي', edge: 'دعم أصلي وسريع للعربية والإنجليزية والفرنسية والإسبانية' },
      { label: 'الأمان والصيانة', legacy: 'أعطال متكررة وعقود صيانة شهرية', edge: 'حماية سحابية عالية بدون صيانة خوادم' },
      { label: 'ملكية الحسابات', legacy: 'مقيد داخل خوادم الوكالة', edge: 'ملكية كاملة ١٠٠٪ للنطاق والحسابات السحابية' },
    ],
    guaranteeTitle: 'ضمان الملكية الكاملة بدون أي قيود مدى الحياة',
    guaranteeBody: 'تعمل منصتك على بنية سحابية حديثة (Cloudflare Edge + Supabase) مسجلة بحساباتك الخاصة. تدفع ٠ دولار شهرياً للاستوديو—فقط تجديد النطاق السنوي (~١٢$ سنوياً). يشمل العرض إشرافاً تقنياً مجانياً لأول ١٢ شهراً، وبعدها تملك حرية الإدارة الكاملة.',
    cta: 'صمّم نطاق مشروعك الآن',
  },
  es: {
    back: 'Volver al Inicio',
    eyebrow: 'ENTREGA SIN RIESGO Y ARQUITECTURA EDGE',
    title: 'Entrega en 3 Pasos y Comparativa Cloud Sin Alquiler',
    subtitle: 'Prueba tu web en vivo en tu móvil antes de pagar nada—y sé dueño del 100 % de tu infraestructura cloud con $0/mes de cuota de alojamiento del estudio.',
    timelineTitle: 'Cómo Entregamos en 3 a 10 Días',
    steps: [
      { num: '01', days: 'Días 1–2', fee: '$0 Adelanto', name: 'Vista Previa Interactiva en Vivo', desc: 'Desplegamos una versión funcional en la nube global para que pruebes el diseño, velocidad e idiomas en tu móvil antes de pagar.' },
      { num: '02', days: 'Días 3–7', fee: 'Hito 50 %', name: 'Base de Datos, Auto-Traducción y CMS Móvil', desc: 'Tras aprobar la vista previa, financias el 50 % para conectar la base de datos protegida, traducción en 4 idiomas, WhatsApp y panel móvil.' },
      { num: '03', days: 'Lanzamiento', fee: '50 % Final', name: 'Dominio Oficial y Entrega 100 % Propia', desc: 'Conectamos tu dominio con SSL, verificamos velocidad 99/100 y entregamos tus cuentas propias con 12 meses de supervisión técnica incluida.' },
    ],
    benchTitle: 'WordPress Tradicional vs. Arquitectura Salam Edge',
    legacyTitle: 'WordPress y Agencias Tradicionales',
    edgeTitle: 'Arquitectura Salam Digital Studio',
    rows: [
      { label: 'Costo Mensual Hosting', legacy: '$60 – $150/mes ($2,160–$5,400 / 3 años)', edge: '$0/mes Cuota Estudio (1er Año Gestionado)' },
      { label: 'Velocidad Global', legacy: '3.2s – 4.8s carga lenta en móvil', edge: '< 0.5s carga instantánea (99/100 Speed)' },
      { label: '4 Idiomas y Árabe RTL', legacy: 'Plugins pesados que rompen el diseño', edge: 'Motor nativo EN / FR / AR (RTL) / ES' },
      { label: 'Seguridad y Mantenimiento', legacy: 'Fallos de plugins y cuotas obligatorias', edge: 'SSL cloud bancario sin parches de servidor' },
      { label: 'Propiedad de Cuentas', legacy: 'Bloqueado en servidores de la agencia', edge: '100 % propiedad del cliente (dominio y cloud)' },
    ],
    guaranteeTitle: 'Garantía de Propiedad Sin Ataduras de Por Vida',
    guaranteeBody: 'Tu web funciona sobre infraestructura cloud gratuita moderna (Cloudflare Edge + Supabase) registrada bajo tus propias cuentas. Pagas $0/mes al estudio—solo la renovación anual de tu dominio (~$12/año). Incluye 12 meses de supervisión técnica gratuita y total independencia después.',
    cta: 'Configurar Mi Proyecto',
  },
} as const;

export default function ProcessPage() {
  const { lang } = useLanguage();
  const c = PROCESS_COPY[lang] || PROCESS_COPY.en;

  return (
    <div className="relative min-h-screen text-[#FAF8F3]">
      <GalaxyBackground />
      <div className="relative z-10">
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E2BA72] transition hover:text-[#FAF8F3]">
            <ArrowLeft className="h-4 w-4" />
            <span>{c.back}</span>
          </Link>

          <div className="mt-6 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C69749]">{c.eyebrow}</p>
            <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-[#FAF8F3] sm:text-5xl">{c.title}</h1>
            <p className="mt-4 text-base leading-relaxed text-[#D6DFDA] sm:text-lg">{c.subtitle}</p>
          </div>

          <section className="mt-12">
            <h2 className="font-serif text-2xl font-bold text-[#FAF8F3] sm:text-3xl">{c.timelineTitle}</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {c.steps.map((step) => (
                <div key={step.num} className="salam-glass-card rounded-2xl border border-[#C69749]/35 p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-[#E2BA72]">{step.num}</span>
                    <span className="rounded-full border border-[#C69749]/40 bg-[#0D4A3A] px-3 py-1 font-mono text-xs font-semibold text-[#E2BA72]">
                      {step.days} • {step.fee}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-bold text-[#FAF8F3]">{step.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#D6DFDA]">{step.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14">
            <h2 className="font-serif text-2xl font-bold text-[#FAF8F3] sm:text-3xl">{c.benchTitle}</h2>
            <div className="salam-glass-card mt-6 overflow-hidden rounded-2xl border border-[#C69749]/35">
              <div className="grid grid-cols-1 border-b border-[#C69749]/25 bg-[#072920] p-4 text-xs font-bold uppercase tracking-wider sm:grid-cols-3">
                <div className="hidden text-[#B9C8C0] sm:block">Architecture Metric</div>
                <div className="text-[#B9C8C0]">{c.legacyTitle}</div>
                <div className="mt-1 text-[#E2BA72] sm:mt-0">{c.edgeTitle}</div>
              </div>
              <div className="divide-y divide-[#C69749]/20">
                {c.rows.map((row) => (
                  <div key={row.label} className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-3 sm:items-center sm:gap-4">
                    <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E2BA72]">{row.label}</div>
                    <div className="flex items-start gap-2 text-sm text-[#B9C8C0]">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B9C8C0]/60" />
                      <span>{row.legacy}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm font-semibold text-[#FAF8F3]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E2BA72]" />
                      <span>{row.edge}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-12 rounded-2xl border border-[#C69749]/40 bg-[#0B352A] p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#E2BA72]" />
              <div>
                <h3 className="font-serif text-xl font-bold text-[#FAF8F3]">{c.guaranteeTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D6DFDA] sm:text-base">{c.guaranteeBody}</p>
                <Link href="/#simulator" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#C69749] px-6 py-3 text-sm font-bold text-[#06241C] transition hover:bg-[#E2BA72]">
                  <span>{c.cta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}
