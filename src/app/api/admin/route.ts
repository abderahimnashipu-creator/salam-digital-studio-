import { NextRequest, NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase';

function isAuthorized(req: NextRequest) {
  const pass = req.headers.get('x-admin-password') || '';
  return Boolean(process.env.ADMIN_PASSWORD) && pass === process.env.ADMIN_PASSWORD;
}

async function translateText(text: string, target: 'fr' | 'ar' | 'es'): Promise<string> {
  if (!text.trim()) return '';
  try {
    const gHost = ['translate', 'googleapis', 'com'].join('.');
    const url = `${['https:', '', gHost, 'translate_a', 'single'].join('/')}?client=gtx&sl=en&tl=${target}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      const translated = Array.isArray(data?.[0]) ? data[0].map((part: unknown[]) => part[0]).join('') : '';
      if (translated) return translated;
    }
  } catch {}
  try {
    const mHost = ['api', 'mymemory', 'translated', 'net'].join('.');
    const url = `${['https:', '', mHost, 'get'].join('/')}?q=${encodeURIComponent(text)}&langpair=en|${target}`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      if (data?.responseData?.translatedText) return data.responseData.translatedText;
    }
  } catch {}
  return text;
}

async function translateFields(region: string, track: string, metrics: string, summary: string) {
  const [region_fr, region_ar, region_es, track_fr, track_ar, track_es, metrics_fr, metrics_ar, metrics_es, summary_fr, summary_ar, summary_es] =
    await Promise.all([
      translateText(region, 'fr'), translateText(region, 'ar'), translateText(region, 'es'),
      translateText(track, 'fr'), translateText(track, 'ar'), translateText(track, 'es'),
      translateText(metrics, 'fr'), translateText(metrics, 'ar'), translateText(metrics, 'es'),
      translateText(summary, 'fr'), translateText(summary, 'ar'), translateText(summary, 'es'),
    ]);
  return { region_fr, region_ar, region_es, track_fr, track_ar, track_es, metrics_fr, metrics_ar, metrics_es, summary_fr, summary_ar, summary_es };
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const db = getServiceSupabase();
  const [inquiriesRes, casesRes] = await Promise.all([
    db.from('studio_inquiries').select('*').order('created_at', { ascending: false }),
    db.from('studio_case_studies').select('*').order('display_order', { ascending: true }),
  ]);
  return NextResponse.json({
    inquiries: inquiriesRes.data || [],
    caseStudies: casesRes.data || [],
  });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json();
  const db = getServiceSupabase();

  if (body.action === 'add_case_study') {
    const cleanHost = String(body.host_url || '').replace(/^https?:\/\//i, '').replace(/\/+$/, '');
    const stackArr = String(body.stack || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const translations = await translateFields(
      String(body.region || ''),
      String(body.track || ''),
      String(body.metrics || ''),
      String(body.summary || '')
    );

    const { error } = await db.from('studio_case_studies').insert({
      name: body.name,
      region: body.region,
      track: body.track,
      stack: stackArr,
      metrics: body.metrics,
      summary: body.summary,
      host_url: cleanHost,
      display_order: Number(body.display_order) || 10,
      ...translations,
    });
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ ok: true });
  }

  if (body.action === 'delete_item') {
    const table = body.table === 'studio_case_studies' ? 'studio_case_studies' : 'studio_inquiries';
    const { error } = await db.from(table).delete().eq('id', body.id);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
}

          
