import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CheckCircle2, ArrowRight, MessageSquare, ShieldCheck, Zap, Clock, Sparkles } from 'lucide-react';
import { STUDIO_SOLUTIONS, getSolutionBySlug } from '@/lib/solutions';
import { SalamLogo } from '@/components/SalamLogo';

export function generateStaticParams() {
  return STUDIO_SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getSolutionBySlug(slug);
  if (!item) return {};

  const host = ['salamdigitalstudio', 'com'].join('.');
  const canonical = `${['https:', '', host, 'solutions', item.slug].join('/')}`;

  return {
    title: item.metaTitle,
    description: item.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: item.metaTitle,
      description: item.metaDescription,
      url: canonical,
      type: 'website',
    },
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getSolutionBySlug(slug);
  if (!item) notFound();

  const host = ['salamdigitalstudio', 'com'].join('.');
  const baseUrl = ['https:', '', host].join('/');
  const waHost = ['wa', 'me'].join('.');
  const waText = `Hello Salam Digital Studio, I'd like a fixed-price quote and 48h live preview for: ${item.title}`;
  const waUrl = `${['https:', '', waHost, '237675557752'].join('/')}?text=${encodeURIComponent(waText)}`;

  const jsonLd = {
    '@context': ['https:', '', ['schema', 'org'].join('.')].join('/'),
    '@graph': [
      {
        '@type': 'Service',
        name: item.title,
        description: item.metaDescription,
        provider: { '@type': 'Organization', name: 'Salam Digital Studio', url: baseUrl },
        areaServed: ['United States', 'United Kingdom', 'United Arab Emirates', 'Worldwide'],
      },
      {
        '@type': 'FAQPage',
        mainEntity: item.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#090A0F] pb-24 text-[#F5F5F7] selection:bg-[#D4AF37] selection:text-[#090A0F]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Ambient Champagne Spotlight Glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[140px]" />

      {/* Top Glass Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#090A0F]/80 px-4 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="Salam Digital Studio Home">
            <SalamLogo size={30} />
          </Link>
          <div className="flex items-center gap-2.5">
            <Link
              href="/process"
              className="hidden rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-[#E5D399] transition hover:border-[#D4AF37]/60 sm:inline-block"
            >
              3-Step Guarantee
            </Link>
            <Link
              href="/#brief"
              className="rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] px-4 py-2 text-xs font-bold text-[#090A0F] shadow-lg shadow-[#D4AF37]/20 transition hover:brightness-105"
            >
              Free 48h Preview
            </Link>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-5xl px-4 pt-12 sm:pt-20">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#F3E5AB]">
          <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>{item.badge}</span>
        </div>

        <h1 className="mt-5 font-serif text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
          {item.title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          {item.heroSubtitle}
        </p>

        {/* Primary Dual CTAs */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/#brief"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] px-7 py-4 text-sm font-bold text-[#090A0F] shadow-xl shadow-[#D4AF37]/20 transition hover:scale-[1.01]"
          >
            <span>Request Free 48h Live Preview</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#D4AF37]/60"
          >
            <MessageSquare className="h-4 w-4 text-[#D4AF37]" />
            <span>Direct WhatsApp Desk</span>
          </a>
        </div>

        {/* Spatial Glass Metric Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#E5D399]">
              <Clock className="h-4 w-4 text-[#D4AF37]" />
              <span>DELIVERY WINDOW</span>
            </div>
            <div className="mt-2 font-serif text-2xl font-bold text-white">{item.deliveryDays}</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#E5D399]">
              <Zap className="h-4 w-4 text-[#D4AF37]" />
              <span>STUDIO HOSTING</span>
            </div>
            <div className="mt-2 font-serif text-2xl font-bold text-white">{item.monthlyHosting}</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#E5D399]">
              <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
              <span>ZERO-RISK TERMS</span>
            </div>
            <div className="mt-2 font-serif text-xl font-bold text-white">$0 Upfront Preview</div>
          </div>
        </div>

        {/* Executive Cost & Speed Comparison */}
        <section className="mt-12 rounded-3xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur-xl sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-white">
            US & UK Agency Benchmark vs. Salam Digital Studio
          </h2>
          <div className="mt-6 space-y-3">
            <div className="grid grid-cols-1 gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:grid-cols-3">
              <div className="font-mono text-xs text-zinc-400">PROJECT COST</div>
              <div className="text-sm text-zinc-400 line-through">{item.agencyCost}</div>
              <div className="text-sm font-semibold text-[#F3E5AB]">{item.studioAdvantage}</div>
            </div>
            <div className="grid grid-cols-1 gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:grid-cols-3">
              <div className="font-mono text-xs text-zinc-400">TURNAROUND</div>
              <div className="text-sm text-zinc-400">6 – 14 Weeks</div>
              <div className="text-sm font-semibold text-[#F3E5AB]">{item.deliveryDays}</div>
            </div>
            <div className="grid grid-cols-1 gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:grid-cols-3">
              <div className="font-mono text-xs text-zinc-400">MONTHLY HOSTING</div>
              <div className="text-sm text-zinc-400">$150 – $350 / mo</div>
              <div className="text-sm font-semibold text-[#F3E5AB]">{item.monthlyHosting}</div>
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section className="mt-12 rounded-3xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur-xl sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-white">Engineering Deliverables</h2>
          <ul className="mt-6 space-y-4">
            {item.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-200 sm:text-base">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQs */}
        <section className="mt-12">
          <h2 className="font-serif text-2xl font-bold text-white">Executive FAQ</h2>
          <div className="mt-5 space-y-4">
            {item.faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
                <h3 className="font-serif text-lg font-bold text-white">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-Links to Other Tracks */}
        <section className="mt-14 border-t border-white/10 pt-10">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
            OTHER ENGINEERING TRACKS
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {STUDIO_SOLUTIONS.filter((s) => s.slug !== item.slug).map((other) => (
              <Link
                key={other.slug}
                href={`/solutions/${other.slug}`}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-[#D4AF37]/60"
              >
                <div className="font-mono text-[11px] text-[#E5D399]">{other.deliveryDays} • $0/Mo Hosting</div>
                <div className="mt-1 font-serif text-base font-bold text-white">{other.title}</div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
