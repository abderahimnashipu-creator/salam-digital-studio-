import { NextRequest, NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase';

function isAuthorized(req: NextRequest) {
  const pass = req.headers.get('x-admin-password') || '';
  return Boolean(process.env.ADMIN_PASSWORD) && pass === process.env.ADMIN_PASSWORD;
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

    const { error } = await db.from('studio_case_studies').insert({
      name: body.name,
      region: body.region,
      track: body.track,
      stack: stackArr,
      metrics: body.metrics,
      summary: body.summary,
      host_url: cleanHost,
      display_order: Number(body.display_order) || 10,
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
      
