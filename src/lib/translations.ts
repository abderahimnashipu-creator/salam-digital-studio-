import { Lang } from './i18n';

export const STUDIO_COPY: Record<Lang, {
  nav: { work: string; simulator: string; capabilities: string; cta: string };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryBtn: string;
    secondaryBtn: string;
    stat1Label: string; stat1Val: string;
    stat2Label: string; stat2Val: string;
    stat3Label: string; stat3Val: string;
  };
  vault: {
    eyebrow: string;
    title: string;
    subtitle: string;
    desktop: string;
    mobile: string;
    cloneBtn: string;
    liveBtn: string;
  };
  sim: {
    eyebrow: string;
    title: string;
    subtitle: string;
    trackLabel: string;
    featuresLabel: string;
    langsLabel: string;
    savingsTitle: string;
    speedTitle: string;
    deliveryTitle: string;
    applyBtn: string;
  };
  brief: {
    eyebrow: string;
    title: string;
    subtitle: string;
    autoFilledBadge: string;
    clearBtn: string;
    name: string;
    company: string;
    email: string;
    whatsapp: string;
    track: string;
    details: string;
    submitBtn: string;
    whatsappBtn: string;
    successTitle: string;
    successDesc: string;
  };
}> = {
  en: {
    nav: { work: 'Case Studies', simulator: 'Architecture Lab', capabilities: 'White-Label', cta: 'Initiate Brief' },
    hero: {
      badge: 'NEXT.JS • SUPABASE • 4-LANGUAGE RTL ARCHITECTURE',
      title: 'Institutional-Grade Digital Flagships Engineered for Global Authority.',
      subtitle: 'We architect ultra-fast web platforms, multilingual portals, and custom SaaS ecosystems with $0/month cloud hosting overhead.',
      primaryBtn: 'Configure Your System',
      secondaryBtn: 'Inspect Live Builds',
      stat1Label: 'Lighthouse Speed', stat1Val: '99 / 100',
      stat2Label: 'Monthly Cloud Rent', stat2Val: '$0 / mo',
      stat3Label: 'Deployment Sprint', stat3Val: '3–10 Days',
    },
    vault: {
      eyebrow: 'VERIFIED PRODUCTION SYSTEMS',
      title: 'Live Proof-of-Work Vault',
      subtitle: 'Switch between Desktop and Mobile viewports to inspect live platforms engineered by our studio.',
      desktop: 'Desktop', mobile: 'Mobile',
      cloneBtn: 'Build Similar System', liveBtn: 'Open Live Site',
    },
    sim: {
      eyebrow: 'INTERACTIVE ARCHITECTURE & ROI LAB',
      title: 'Configure Your Platform & Auto-Fill Brief',
      subtitle: 'Select your business track, modules, and target languages to benchmark speed, infrastructure savings, and pre-fill your executive brief.',
      trackLabel: '1. Select Business Track',
      featuresLabel: '2. Select Core Modules',
      langsLabel: '3. Target Markets & Languages',
      savingsTitle: '3-Year Legacy Hosting Saved',
      speedTitle: 'Edge Global Response',
      deliveryTitle: 'Estimated Sprint',
      applyBtn: 'Auto-Fill Executive Brief Below ↓',
    },
    brief: {
      eyebrow: 'EXECUTIVE DISCOVERY PORTAL',
      title: 'Submit Your Project Brief',
      subtitle: 'Pre-configured from your selections above—or customize manually for a tailored architecture proposal within 24 hours.',
      autoFilledBadge: 'Guided Preset Loaded (Editable)',
      clearBtn: 'Reset to Blank',
      name: 'Full Name', company: 'Company / Agency', email: 'Work Email', whatsapp: 'WhatsApp Number',
      track: 'Selected Architecture Track', details: 'Project Goals, Timeline & Custom Notes',
      submitBtn: 'Transmit Brief to Studio', whatsappBtn: 'Dispatch via WhatsApp Concierge',
      successTitle: 'Executive Brief Received',
      successDesc: 'Your specifications are logged in our command database. Expect a tailored scope response within 24 hours.',
    },
  },
      fr: {
    nav: { work: 'Réalisations', simulator: 'Labo Architecture', capabilities: 'Marque Blanche', cta: 'Lancer un Projet' },
    hero: {
      badge: 'NEXT.JS • SUPABASE • ARCHITECTURE RTL 4 LANGUES',
      title: 'Des Plateformes Digitales de Rang Institutionnel pour une Autorité Mondiale.',
      subtitle: 'Nous concevons des sites ultra-rapides, des portails multilingues et des SaaS sur mesure avec 0 $/mois de frais d’hébergement cloud.',
      primaryBtn: 'Configurer Votre Système',
      secondaryBtn: 'Explorer Nos Projets',
      stat1Label: 'Score Lighthouse', stat1Val: '99 / 100',
      stat2Label: 'Loyer Cloud Mensuel', stat2Val: '0 $ / mois',
      stat3Label: 'Sprint de Livraison', stat3Val: '3–10 Jours',
    },
    vault: {
      eyebrow: 'SYSTÈMES EN PRODUCTION VÉRIFIÉS',
      title: 'Coffre-Fort des Réalisations Live',
      subtitle: 'Basculez entre vue Ordinateur et Mobile pour inspecter nos plateformes en ligne.',
      desktop: 'Ordinateur', mobile: 'Mobile',
      cloneBtn: 'Créer un Système Similaire', liveBtn: 'Voir le Site Live',
    },
    sim: {
      eyebrow: 'SIMULATEUR INTERACTIF D’ARCHITECTURE & ROI',
      title: 'Configurez Votre Plateforme & Pré-remplissez le Brief',
      subtitle: 'Choisissez votre secteur, vos modules et vos langues pour calculer vos économies cloud et pré-remplir votre dossier.',
      trackLabel: '1. Choisir le Secteur',
      featuresLabel: '2. Sélectionner les Modules',
      langsLabel: '3. Marchés & Langues Cibles',
      savingsTitle: 'Économies Hébergement (3 Ans)',
      speedTitle: 'Réponse Edge Mondiale',
      deliveryTitle: 'Délai Estimé',
      applyBtn: 'Pré-remplir le Brief Ci-Dessous ↓',
    },
    brief: {
      eyebrow: 'PORTAIL EXÉCUTIF DE DÉCOUVERTE',
      title: 'Transmettre Votre Brief Projet',
      subtitle: 'Pré-rempli selon vos choix ci-dessus — ou modifiable librement pour recevoir une proposition sous 24h.',
      autoFilledBadge: 'Configuration Guidée Chargée (Modifiable)',
      clearBtn: 'Vider le Formulaire',
      name: 'Nom Complet', company: 'Entreprise / Agence', email: 'Email Professionnel', whatsapp: 'Numéro WhatsApp',
      track: 'Architecture Sélectionnée', details: 'Objectifs, Délais & Notes Personnalisées',
      submitBtn: 'Envoyer le Brief au Studio', whatsappBtn: 'Envoyer via Conciergerie WhatsApp',
      successTitle: 'Brief Exécutif Reçu',
      successDesc: 'Vos spécifications sont enregistrées. Vous recevrez une proposition sur mesure sous 24 heures.',
    },
  },
  ar: {
    nav: { work: 'أعمالنا', simulator: 'مختبر البنية', capabilities: 'الوكالة البيضاء', cta: 'ابدأ مشروعك' },
    hero: {
      badge: 'NEXT.JS • SUPABASE • بنية متعددة اللغات تدعم العربية RTL',
      title: 'منصات رقمية بمعايير مؤسسية تعزز حضورك العالمي.',
      subtitle: 'نهندس مواقع فائقة السرعة، وبوابات متعددة اللغات، وأنظمة SaaS مخصصة بتكلفة استضافة سحابية 0 دولار شهرياً.',
      primaryBtn: 'صمم نظامك الآن',
      secondaryBtn: 'استعرض المشاريع الحية',
      stat1Label: 'سرعة الأداء', stat1Val: '99 / 100',
      stat2Label: 'تكلفة السحابة شهرياً', stat2Val: '$0 / شهر',
      stat3Label: 'مدة التنفيذ', stat3Val: '3–10 أيام',
    },
    vault: {
      eyebrow: 'أنظمة حية قيد التشغيل',
      title: 'معرض المشاريع الموثقة',
      subtitle: 'بدّل بين عرض سطح المكتب والجوال لمعاينة المنصات الحية التي طورها الاستوديو.',
      desktop: 'سطح المكتب', mobile: 'الجوال',
      cloneBtn: 'اطلب نظاماً مشابهاً', liveBtn: 'زيارة الموقع الحي',
    },
    sim: {
      eyebrow: 'مختبر البنية التفاعلي والعائد على الاستثمار',
      title: 'خصص منصتك واملأ ملف المشروع تلقائياً',
      subtitle: 'اختر مجال عملك والوحدات واللغات المستهدفة لحساب التوفير السحابي وتعبئة طلبك تلقائياً.',
      trackLabel: '١. اختر مسار العمل',
      featuresLabel: '٢. اختر الوحدات الأساسية',
      langsLabel: '٣. الأسواق واللغات المستهدفة',
      savingsTitle: 'توفير الاستضافة خلال ٣ سنوات',
      speedTitle: 'سرعة الاستجابة العالمية',
      deliveryTitle: 'مدة التسليم المقدرة',
      applyBtn: 'تعبئة ملف المشروع تلقائياً أدناه ↓',
    },
    brief: {
      eyebrow: 'بوابة المشاريع التنفيذية',
      title: 'أرسل تفاصيل مشروعك',
      subtitle: 'تمت تعبئته مسبقاً بناءً على اختياراتك أعلاه — أو يمكنك تعديله يدوياً للحصول على عرض خلال 24 ساعة.',
      autoFilledBadge: 'تم تحميل الإعداد الموجه (قابل للتعديل)',
      clearBtn: 'مسح النموذج',
      name: 'الاسم الكامل', company: 'الشركة / الوكالة', email: 'البريد الإلكتروني', whatsapp: 'رقم واتساب',
      track: 'المسار الهندسي المختار', details: 'أهداف المشروع والجدول الزمني وملاحظات إضافية',
      submitBtn: 'إرسال الملف إلى الاستوديو', whatsappBtn: 'إرسال فوري عبر واتساب',
      successTitle: 'تم استلام ملف المشروع بنجاح',
      successDesc: 'تم تسجيل متطلباتك في قاعدة بياناتنا. سنوافيك بالعرض المخصص خلال 24 ساعة.',
    },
  },
  es: {
    nav: { work: 'Casos de Éxito', simulator: 'Lab Arquitectura', capabilities: 'Marca Blanca', cta: 'Iniciar Proyecto' },
    hero: {
      badge: 'NEXT.JS • SUPABASE • ARQUITECTURA RTL EN 4 IDIOMAS',
      title: 'Plataformas Digitales de Nivel Institucional para Autoridad Global.',
      subtitle: 'Diseñamos plataformas web ultrarrápidas, portales multilingües y ecosistemas SaaS con $0/mes en costos de alojamiento en la nube.',
      primaryBtn: 'Configurar Tu Sistema',
      secondaryBtn: 'Ver Proyectos en Vivo',
      stat1Label: 'Velocidad Lighthouse', stat1Val: '99 / 100',
      stat2Label: 'Renta Cloud Mensual', stat2Val: '$0 / mes',
      stat3Label: 'Sprint de Entrega', stat3Val: '3–10 Días',
    },
    vault: {
      eyebrow: 'SISTEMAS EN PRODUCCIÓN VERIFICADOS',
      title: 'Bóveda de Proyectos en Vivo',
      subtitle: 'Alterna entre vista Escritorio y Móvil para inspeccionar plataformas reales creadas por nuestro estudio.',
      desktop: 'Escritorio', mobile: 'Móvil',
      cloneBtn: 'Crear Sistema Similar', liveBtn: 'Abrir Sitio en Vivo',
    },
    sim: {
      eyebrow: 'LABORATORIO INTERACTIVO DE ARQUITECTURA Y ROI',
      title: 'Configura Tu Plataforma y Autocompleta el Brief',
      subtitle: 'Selecciona tu sector, módulos e idiomas para calcular ahorros en la nube y autocompletar tu solicitud ejecutiva.',
      trackLabel: '1. Selecciona el Sector',
      featuresLabel: '2. Elige Módulos Clave',
      langsLabel: '3. Mercados e Idiomas',
      savingsTitle: 'Ahorro en Hosting (3 Años)',
      speedTitle: 'Respuesta Edge Global',
      deliveryTitle: 'Tiempo Estimado',
      applyBtn: 'Autocompletar Brief Ejecutivo Abajo ↓',
    },
    brief: {
      eyebrow: 'PORTAL EJECUTIVO DE DESCUBRIMIENTO',
      title: 'Envía el Brief de Tu Proyecto',
      subtitle: 'Preconfigurado con tus elecciones anteriores — o personalízalo manualmente para recibir propuesta en 24h.',
      autoFilledBadge: 'Configuración Guiada Cargada (Editable)',
      clearBtn: 'Limpiar Formulario',
      name: 'Nombre Completo', company: 'Empresa / Agencia', email: 'Correo Corporativo', whatsapp: 'Número de WhatsApp',
      track: 'Arquitectura Seleccionada', details: 'Objetivos, Plazos y Notas Personalizadas',
      submitBtn: 'Enviar Brief al Estudio', whatsappBtn: 'Enviar vía Concierge WhatsApp',
      successTitle: 'Brief Ejecutivo Recibido',
      successDesc: 'Tus especificaciones están registradas. Recibirás una propuesta a medida en menos de 24 horas.',
    },
  },
};
        
