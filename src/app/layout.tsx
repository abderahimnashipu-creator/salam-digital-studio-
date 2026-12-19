import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/lib/i18n';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  metadataBase: new URL('https://salamdigitalstudio.com'),
  title: {
    default: 'Salam Digital Studio | Web Engineering & Global SaaS Systems',
    template: '%s | Salam Digital Studio',
  },
  description:
    'High-trust multilingual websites, booking portals, and custom web apps in English, French, Arabic & Spanish—engineered on $0/month cloud hosting in 3 to 10 days.',
  keywords: [
    'Salam Digital Studio',
    'website designer Bamenda',
    'web developer Cameroon',
    'website builder Cameroon',
    'création site web Cameroun',
    'développeur web Bamenda Douala Yaoundé',
    'multilingual website development',
    'Arabic English website agency',
    'custom booking portal developer',
    'Next.js SaaS development studio',
    'تصميم وتطوير المواقع الإلكترونية',
  ],
  alternates: {
    canonical: 'https://salamdigitalstudio.com',
    languages: {
      en: 'https://salamdigitalstudio.com',
      fr: 'https://salamdigitalstudio.com',
      ar: 'https://salamdigitalstudio.com',
      es: 'https://salamdigitalstudio.com',
    },
  },
  openGraph: {
    type: 'website',
    url: 'https://salamdigitalstudio.com',
    siteName: 'Salam Digital Studio',
    title: 'Salam Digital Studio | Institutional Web Engineering & Global SaaS Systems',
    description:
      'Ultra-fast websites, client portals, and custom web apps in EN, FR, AR & ES on $0/month cloud hosting—delivered in 3 to 10 days.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Salam Digital Studio | Web Engineering & Global SaaS Systems',
    description:
      'Ultra-fast multilingual websites and booking systems on $0/month cloud hosting.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Salam Digital Studio',
  url: 'https://salamdigitalstudio.com',
  telephone: '+237675557752',
  email: 'salamdigitalstudio3@gmail.com',
  description:
    'Custom software and multilingual website development studio based in Bamenda, serving Cameroon (Bamenda, Douala, Yaoundé, Buea) and global clients in English, French, Arabic, and Spanish.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bamenda',
    addressRegion: 'North West',
    addressCountry: 'CM',
  },
  areaServed: [
    { '@type': 'City', name: 'Bamenda' },
    { '@type': 'City', name: 'Douala' },
    { '@type': 'City', name: 'Yaoundé' },
    { '@type': 'City', name: 'Buea' },
    { '@type': 'Country', name: 'Cameroon' },
    { '@type': 'Country', name: 'United Arab Emirates' },
  ],
  knowsLanguage: ['en', 'fr', 'ar', 'es'],
  priceRange: '$$',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-[#06241C] font-sans text-[#FAF8F3] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          {children}
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
