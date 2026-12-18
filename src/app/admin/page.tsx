'use client';

import React, { useState } from 'react';
import { Lock, Trash2, MessageSquare, Mail, PlusCircle, RefreshCw } from 'lucide-react';
import { SalamLogo } from '@/components/SalamLogo';

export default function StudioAdminPage() {
  const [password, setPassword] = useState('');
  const [authed, setAuthed] = useState(false);
  const [tab, setTab] = useState<'inquiries' | 'cases'>('inquiries');
  const [inquiries, setInquiries] = useState<Record<string, unknown>[]>([]);
  const [caseStudies, setCaseStudies] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const [name, setName] = useState('');
  const [region, setRegion] = useState('');
  const [track, setTrack] = useState('');
  const [stack, setStack] = useState('Next.js 15, Supabase RLS, EN/FR/AR/ES');
  const [metrics, setMetrics] = useState('99/100 Speed • $0/mo Cloud Hosting');
  const [summary, setSummary] = useState('');
  const [hostUrl, setHostUrl] = useState('');

  const fetchAll = async (passToUse = password) => {
    setLoading(true);
    setMsg('');
    const res = await fetch('/api/admin', { headers: { 'x-admin-password': passToUse } });
    if (!res.ok) {
      setMsg('Invalid admin password');
      setLoading(false);
      return;
    }
    const data = await res.json();
    setInquiries(data.inquiries || []);
    setCaseStudies(data.caseStudies || []);
    setAuthed(true);
    setLoading(false);
  };

  const handleAddCase = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg('Translating to FR, AR & ES and publishing...');
    const res = await fetch('/api/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body: JSON.stringify({ action: 'add_case_study', name, region, track, stack, metrics, summary, host_url: hostUrl }),
    });
    if (res.ok) {
      setName(''); setRegion(''); setTrack(''); setSummary(''); setHostUrl('');
      setMsg('Published & translated to all 4 languages!');
      await fetchAll();
    } else {
      setMsg('Failed to publish case study');
      setLoading(false);
    }
  };

  const handleDelete = async (table: 'studio_inquiries' | 'studio_case_studies', id: string) => {
    await fetch('/api/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body: JSON.stringify({ action: 'delete_item', table, id }),
    });
    await fetchAll();
  };
                              const formatCameroonTime = (iso: unknown) => {
    if (!iso) return '';
    return new Date(String(iso)).toLocaleString('en-GB', {
      timeZone: 'Africa/Douala',
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const makeWaReply = (rawPhone: unknown, clientName: unknown) => {
    const digits = String(rawPhone || '').replace(/\D/g, '');
    const waHost = ['wa', 'me'].join('.');
    const text = `Hello ${clientName || ''}, thank you for submitting your executive project brief to Salam Digital Studio. We have reviewed your specifications and would love to share your tailored architecture scope.`;
    return `${['https:', '', waHost, digits].join('/')}?text=${encodeURIComponent(text)}`;
  };

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#06241C] px-4">
        <form
          onSubmit={(e) => { e.preventDefault(); fetchAll(); }}
          className="w-full max-w-sm space-y-4 rounded-2xl border border-[#1E473B] bg-[#0B352A] p-6"
        >
          <SalamLogo size={34} />
          <div className="flex items-center gap-2 font-mono text-xs text-[#E2BA72]">
            <Lock className="h-4 w-4 text-[#C69749]" />
            <span>STUDIO COMMAND ACCESS</span>
          </div>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Admin Password"
            className="w-full rounded-xl border border-[#264D41] bg-[#06241C] px-4 py-3 text-sm text-[#FAF8F3] focus:border-[#C69749] focus:outline-none"
          />
          {msg && <p className="font-mono text-xs text-[#E2BA72]">{msg}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#C69749] py-3 text-xs font-bold uppercase tracking-wider text-[#06241C]"
          >
            {loading ? 'Verifying...' : 'Unlock Command'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#06241C] pb-16 text-[#FAF8F3]">
      <header className="border-b border-[#1D4438] bg-[#041913] px-4 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <SalamLogo size={32} />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fetchAll()}
              className="rounded-lg border border-[#264D41] bg-[#0B352A] p-2 text-[#E2BA72]"
              aria-label="Refresh"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <a href="/" className="rounded-lg border border-[#264D41] bg-[#0B352A] px-3 py-1.5 font-mono text-xs text-[#FAF8F3]">
              Live Site
            </a>
          </div>
        </div>
      </header>
                      <main className="mx-auto max-w-5xl px-4 pt-6">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('inquiries')}
            className={`rounded-xl px-4 py-2.5 font-mono text-xs font-bold ${
              tab === 'inquiries' ? 'bg-[#C69749] text-[#06241C]' : 'border border-[#1E473B] bg-[#0B352A] text-[#B9C8C0]'
            }`}
          >
            Client Briefs ({inquiries.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('cases')}
            className={`rounded-xl px-4 py-2.5 font-mono text-xs font-bold ${
              tab === 'cases' ? 'bg-[#C69749] text-[#06241C]' : 'border border-[#1E473B] bg-[#0B352A] text-[#B9C8C0]'
            }`}
          >
            Case Studies ({caseStudies.length})
          </button>
        </div>

        {tab === 'inquiries' ? (
          <div className="mt-6 space-y-4">
            {inquiries.length === 0 && (
              <p className="rounded-xl border border-[#1E473B] bg-[#0B352A] p-6 text-sm text-[#9FB3A8]">
                No client briefs submitted yet.
              </p>
            )}
            {inquiries.map((item) => (
              <div key={String(item.id)} className="rounded-2xl border border-[#1E473B] bg-[#0B352A] p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="font-serif text-lg font-bold text-[#FAF8F3]">
                      {String(item.full_name)} {item.company ? `• ${String(item.company)}` : ''}
                    </div>
                    <div className="font-mono text-xs text-[#E2BA72]">
                      {String(item.project_track)} • {formatCameroonTime(item.created_at)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete('studio_inquiries', String(item.id))}
                    className="rounded-lg border border-[#3E2424] bg-[#261212] p-2 text-red-300"
                    aria-label="Delete brief"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-3 whitespace-pre-line text-xs leading-relaxed text-[#D6DFDA]">{String(item.brief_details)}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {Boolean(item.whatsapp) && (
                    <a
                      href={makeWaReply(item.whatsapp, item.full_name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#C69749] px-3 py-1.5 text-xs font-bold text-[#06241C]"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>WhatsApp ({String(item.whatsapp)})</span>
                    </a>
                  )}
                  <a
                    href={`mailto:${String(item.email)}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#2E5D4E] bg-[#06241C] px-3 py-1.5 text-xs text-[#FAF8F3]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#C69749]" />
                    <span>{String(item.email)}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            <form onSubmit={handleAddCase} className="space-y-3 rounded-2xl border border-[#1E473B] bg-[#0B352A] p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-[#E2BA72]">
                <PlusCircle className="h-4 w-4 text-[#C69749]" />
                <span>ADD CASE STUDY (AUTO-TRANSLATES TO FR, AR & ES)</span>
              </div>
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Project Name (e.g. Al Karama Dental Dubai)" className="w-full rounded-xl border border-[#264D41] bg-[#06241C] px-3.5 py-2.5 text-xs text-[#FAF8F3]" />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input required value={region} onChange={(e) => setRegion(e.target.value)} placeholder="Region (e.g. Dubai, UAE)" className="w-full rounded-xl border border-[#264D41] bg-[#06241C] px-3.5 py-2.5 text-xs text-[#FAF8F3]" />
                <input required value={track} onChange={(e) => setTrack(e.target.value)} placeholder="Track (e.g. Bilingual Medical Portal)" className="w-full rounded-xl border border-[#264D41] bg-[#06241C] px-3.5 py-2.5 text-xs text-[#FAF8F3]" />
              </div>
              <input required value={hostUrl} onChange={(e) => setHostUrl(e.target.value)} placeholder="Live Domain (e.g. client-site.vercel.app)" className="w-full rounded-xl border border-[#264D41] bg-[#06241C] px-3.5 py-2.5 text-xs text-[#FAF8F3]" />
              <input required value={stack} onChange={(e) => setStack(e.target.value)} placeholder="Tech Stack (comma-separated)" className="w-full rounded-xl border border-[#264D41] bg-[#06241C] px-3.5 py-2.5 text-xs text-[#FAF8F3]" />
              <input required value={metrics} onChange={(e) => setMetrics(e.target.value)} placeholder="Key Metric Badge" className="w-full rounded-xl border border-[#264D41] bg-[#06241C] px-3.5 py-2.5 text-xs text-[#FAF8F3]" />
              <textarea required rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="English Executive Summary (auto-translates on publish)" className="w-full rounded-xl border border-[#264D41] bg-[#06241C] px-3.5 py-2.5 text-xs text-[#FAF8F3]" />
              {msg && <p className="font-mono text-xs text-[#E2BA72]">{msg}</p>}
              <button type="submit" disabled={loading} className="w-full rounded-xl bg-[#C69749] py-3 text-xs font-bold uppercase tracking-wider text-[#06241C]">
                {loading ? 'Publishing & Translating...' : 'Publish & Auto-Translate Case Study'}
              </button>
            </form>

            <div className="space-y-3">
              {caseStudies.map((cs) => (
                <div key={String(cs.id)} className="flex items-center justify-between rounded-xl border border-[#1E473B] bg-[#0B352A] p-4">
                  <div>
                    <div className="font-serif text-sm font-bold text-[#FAF8F3]">{String(cs.name)}</div>
                    <div className="font-mono text-[11px] text-[#9FB3A8]">{String(cs.host_url)} • {String(cs.region)}</div>
                  </div>
                  <button type="button" onClick={() => handleDelete('studio_case_studies', String(cs.id))} className="rounded-lg border border-[#3E2424] bg-[#261212] p-2 text-red-300">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

                      
