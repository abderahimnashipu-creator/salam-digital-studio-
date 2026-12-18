import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Playfair_Display, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/lib/i18n';

const sans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans' });
const serif = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'Salam Digital Studio | Institutional Web Engineering & Global SaaS Systems',
  description:
    'Elite Next.js, Supabase & multilingual RTL digital engineering studio. Zero-monthly-hosting cloud architecture for ambitious global firms and agencies.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-[#06241C] font-sans text-[#FAF8F3] antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
                                  }
