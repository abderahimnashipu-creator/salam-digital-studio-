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
    nav: { work: 'Live Work', simulator: 'Project Builder', capabilities: 'Why Us', cta: 'Start Project' },
    hero: {
      badge: 'MODERN CLOUD WEB SYSTEMS • 4 LANGUAGES & ARABIC RTL',
      title: 'High-Trust Websites & Digital Platforms Built to Win Global Clients.',
      subtitle: 'We build ultra-fast websites, client portals, and custom web apps on $0/month studio hosting fees (1st year managed included)—delivered in 3 to 10 days.',
      primaryBtn: 'Build Your Custom Scope',
      secondaryBtn: 'See Live Client Sites',
      stat1Label: 'Performance Score', stat1Val: '99 / 100',
      stat2Label: 'Studio Hosting Fee', stat2Val: '$0 / mo',
      stat3Label: 'Delivery Time', stat3Val: '3–10 Days',
    },
    vault: {
      eyebrow: 'PROVEN CLIENT PLATFORMS',
      title: 'Live Work Showcase',
      subtitle: 'Swipe through our live platforms and switch between Phone and Desktop views right below.',
      desktop: 'Desktop', mobile: 'Phone',
      cloneBtn: 'Request Similar Build', liveBtn: 'Open Live Site',
    },
    sim: {
      eyebrow: 'INTERACTIVE PROJECT CONFIGURATOR',
      title: 'Customize Your Website & Auto-Fill Your Request',
      subtitle: 'Choose your industry, features, and languages to see your cloud hosting savings and automatically prepare your project brief.',
      trackLabel: '1. Choose Your Business Type',
      featuresLabel: '2. Select Features You Need',
      langsLabel: '3. Select Customer Languages',
      savingsTitle: '3-Year Hosting Fees Saved',
      speedTitle: 'Global Page Speed',
      deliveryTitle: 'Estimated Delivery',
      applyBtn: 'Auto-Fill My Project Request Below ↓',
    },
    brief: {
      eyebrow: 'START YOUR PROJECT',
      title: 'Tell Us About Your Website',
      subtitle: 'Already filled with your selections above—or edit freely to receive a tailored proposal within 24 hours.',
      autoFilledBadge: 'Guided Selections Loaded (Editable)',
      clearBtn: 'Clear Form',
      name: 'Your Full Name', company: 'Company or Agency Name', email: 'Email Address', whatsapp: 'WhatsApp Number',
      track: 'Selected Project Type', details: 'Describe your goals, timeline, or any custom requests',
      submitBtn: 'Submit Project Request', whatsappBtn: 'Chat on WhatsApp Now',
      successTitle: 'Project Request Received',
      successDesc: 'Thank you! Your details are saved with our studio team. We will send your custom proposal within 24 hours.',
    },
  },
  fr: {
    nav: { work: 'Nos Sites', simulator: 'Configurateur', capabilities: 'Avantages', cta: 'Démarrer' },
    hero: {
      badge: 'SITES WEB MODERNES • 4 LANGUES & ARABE RTL',
      title: 'Des Sites Web & Plateformes d’Exception pour Convaincre Vos Clients Internationaux.',
      subtitle: 'Nous créons des sites ultra-rapides, portails clients et applications sur mesure avec 0 $/mois de frais d’hébergement studio (1re année gérée incluse) — livrés en 3 à 10 jours.',
      primaryBtn: 'Configurer Mon Projet',
      secondaryBtn: 'Voir les Sites en Direct',
      stat1Label: 'Score de Rapidité', stat1Val: '99 / 100',
      stat2Label: 'Frais Hébergement Studio', stat2Val: '0 $ / mois',
      stat3Label: 'Délai de Livraison', stat3Val: '3–10 Jours',
    },
    vault: {
      eyebrow: 'PLATEFORMES CLIENTS VÉRIFIÉES',
      title: 'Nos Réalisations en Direct',
      subtitle: 'Faites défiler nos projets et basculez entre vue Mobile et Ordinateur juste en dessous.',
      desktop: 'Ordinateur', mobile: 'Mobile',
      cloneBtn: 'Demander un Site Similaire', liveBtn: 'Visiter le Site',
    },
    sim: {
      eyebrow: 'CONFIGURATEUR DE PROJET INTERACTIF',
      title: 'Personnalisez Votre Site & Pré-remplissez Votre Demande',
      subtitle: 'Choisissez votre activité, vos options et vos langues pour estimer vos économies et préparer automatiquement votre demande.',
      trackLabel: '1. Choisissez Votre Secteur',
      featuresLabel: '2. Sélectionnez Vos Fonctionnalités',
      langsLabel: '3. Langues de Vos Clients',
      savingsTitle: 'Économies d’Hébergement (3 Ans)',
      speedTitle: 'Vitesse Mondiale',
      deliveryTitle: 'Délai Estimé',
      applyBtn: 'Pré-remplir Ma Demande Ci-Dessous ↓',
    },
    brief: {
      eyebrow: 'LANCER VOTRE PROJET',
      title: 'Parlez-Nous de Votre Site Web',
      subtitle: 'Pré-rempli avec vos choix ci-dessus — ou modifiable librement pour recevoir une proposition sous 24h.',
      autoFilledBadge: 'Sélection Guidée Chargée (Modifiable)',
      clearBtn: 'Effacer',
      name: 'Votre Nom Complet', company: 'Entreprise ou Agence', email: 'Adresse Email', whatsapp: 'Numéro WhatsApp',
      track: 'Type de Projet Choisi', details: 'Décrivez vos objectifs, délais ou besoins spécifiques',
      submitBtn: 'Envoyer Ma Demande', whatsappBtn: 'Discuter sur WhatsApp',
      successTitle: 'Demande Bien Reçue',
      successDesc: 'Merci ! Vos informations sont enregistrées. Nous vous enverrons une proposition sur mesure sous 24 heures.',
    },
  },
  ar: {
    nav: { work: 'أعمالنا', simulator: 'صمم موقعك', capabilities: 'مميزاتنا', cta: 'ابدأ الآن' },
    hero: {
      badge: 'أنظمة ويب سحابية حديثة • ٤ لغات ودعم كامل للعربية',
      title: 'مواقع إلكترونية ومنصات رقمية رفيعة المستوى لجذب كبار العملاء.',
      subtitle: 'نبني مواقع فائقة السرعة وبوابات عملاء وتطبيقات مخصصة برسوم استضافة 0 دولار شهرياً من الاستوديو (مع إشراف سنة أولى مجاناً) — وتُسلم خلال ٣ إلى ١٠ أيام.',
      primaryBtn: 'حدد مواصفات موقعك',
      secondaryBtn: 'شاهد المواقع الحية',
      stat1Label: 'سرعة الأداء', stat1Val: '99 / 100',
      stat2Label: 'رسوم استضافة الاستوديو', stat2Val: '$0 / شهر',
      stat3Label: 'مدة التسليم', stat3Val: '3–10 أيام',
    },
    vault: {
      eyebrow: 'منصات عملاء موثقة',
      title: 'معرض الأعمال الحية',
      subtitle: 'تصفح مشاريعنا الحية وبدّل بين عرض الجوال والكمبيوتر مباشرة في الأسفل.',
      desktop: 'كمبيوتر', mobile: 'جوال',
      cloneBtn: 'اطلب موقعاً مشابهاً', liveBtn: 'فتح الموقع الحي',
    },
    sim: {
      eyebrow: 'أداة تخطيط المشروع التفاعلية',
      title: 'خصص موقعك واملأ طلبك تلقائياً',
      subtitle: 'اختر مجال عملك والمميزات واللغات لمعرفة التوفير في الاستضافة وتجهيز طلبك تلقائياً.',
      trackLabel: '١. اختر نوع نشاطك التجاري',
      featuresLabel: '٢. اختر المميزات المطلوبة',
      langsLabel: '٣. لغات عملائك المستهدفين',
      savingsTitle: 'توفير رسوم الاستضافة (٣ سنوات)',
      speedTitle: 'سرعة التصفح العالمية',
      deliveryTitle: 'مدة التسليم المتوقعة',
      applyBtn: 'تعبئة طلبي تلقائياً في الأسفل ↓',
    },
    brief: {
      eyebrow: 'ابدأ مشروعك',
      title: 'أخبرنا عن موقعك المطلوب',
      subtitle: 'تمت تعبئته باختياراتك أعلاه — أو يمكنك تعديله بحرية للحصول على عرض خلال ٢٤ ساعة.',
      autoFilledBadge: 'تم تحميل اختياراتك (قابل للتعديل)',
      clearBtn: 'مسح النموذج',
      name: 'الاسم الكامل', company: 'اسم الشركة أو الوكالة', email: 'البريد الإلكتروني', whatsapp: 'رقم واتساب',
      track: 'نوع المشروع المختار', details: 'اشرح أهدافك أو جدولك الزمني أو أي طلبات إضافية',
      submitBtn: 'إرسال الطلب الآن', whatsappBtn: 'تواصل عبر واتساب مباشرة',
      successTitle: 'تم استلام طلبك بنجاح',
      successDesc: 'شكراً لك! تم حفظ تفاصيل مشروعك وسنرسل لك العرض المخصص خلال ٢٤ ساعة.',
    },
  },
  es: {
    nav: { work: 'Proyectos', simulator: 'Configurador', capabilities: 'Ventajas', cta: 'Empezar' },
    hero: {
      badge: 'SITIOS WEB MODERNOS • 4 IDIOMAS Y ÁRABE RTL',
      title: 'Sitios Web y Plataformas de Alto Nivel para Ganar Clientes Globales.',
      subtitle: 'Creamos sitios web ultrarrápidos, portales de clientes y apps a medida con $0/mes en cuotas de alojamiento del estudio (1er año gestionado incluido) — entregados en 3 a 10 días.',
      primaryBtn: 'Configurar Mi Proyecto',
      secondaryBtn: 'Ver Sitios en Vivo',
      stat1Label: 'Puntuación de Velocidad', stat1Val: '99 / 100',
      stat2Label: 'Cuota Alojamiento Estudio', stat2Val: '$0 / mes',
      stat3Label: 'Tiempo de Entrega', stat3Val: '3–10 Días',
    },
    vault: {
      eyebrow: 'PLATAFORMAS VERIFICADAS',
      title: 'Muestra de Proyectos en Vivo',
      subtitle: 'Desliza nuestros proyectos y alterna entre vista Móvil y Escritorio justo debajo.',
      desktop: 'Escritorio', mobile: 'Móvil',
      cloneBtn: 'Pedir Sitio Similar', liveBtn: 'Abrir Sitio en Vivo',
    },
    sim: {
      eyebrow: 'CONFIGURADOR INTERACTIVO DE PROYECTOS',
      title: 'Personaliza Tu Web y Autocompleta Tu Solicitud',
      subtitle: 'Elige tu sector, funciones e idiomas para ver tus ahorros de alojamiento y preparar tu solicitud automáticamente.',
      trackLabel: '1. Elige Tu Tipo de Negocio',
      featuresLabel: '2. Selecciona las Funciones',
      langsLabel: '3. Idiomas de Tus Clientes',
      savingsTitle: 'Ahorro en Hosting (3 Años)',
      speedTitle: 'Velocidad Global',
      deliveryTitle: 'Entrega Estimada',
      applyBtn: 'Autocompletar Mi Solicitud Abajo ↓',
    },
    brief: {
      eyebrow: 'INICIA TU PROYECTO',
      title: 'Cuéntanos Sobre Tu Sitio Web',
      subtitle: 'Ya incluye tus elecciones anteriores — o edítalo libremente para recibir una propuesta en 24 horas.',
      autoFilledBadge: 'Selección Guiada Cargada (Editable)',
      clearBtn: 'Limpiar Formulario',
      name: 'Nombre Completo', company: 'Empresa o Agencia', email: 'Correo Electrónico', whatsapp: 'Número de WhatsApp',
      track: 'Tipo de Proyecto Elegido', details: 'Describe tus objetivos, plazos o solicitudes especiales',
      submitBtn: 'Enviar Solicitud', whatsappBtn: 'Chatear por WhatsApp',
      successTitle: 'Solicitud Recibida',
      successDesc: '¡Gracias! Tus datos están guardados. Te enviaremos una propuesta personalizada en menos de 24 horas.',
    },
  },
};
