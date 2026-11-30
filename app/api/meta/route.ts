import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { META_PIXEL_ID } from '@/lib/meta';

export const runtime = 'nodejs';

// Meta Conversions API: the server-side copy of a Pixel event, sent with the same event_id so Meta
// counts it once. Catches sign-ups the browser pixel misses (iOS, ad blockers).
// Does nothing until META_CAPI_TOKEN (Events Manager → Settings → Conversions API → Generate access token) is set.
const ALLOWED = new Set(['CompleteRegistration', 'StartTrial', 'Subscribe', 'ViewContent', 'Lead', 'InitiateCheckout']);
const h = (v?: string | null) => (v ? createHash('sha256').update(v.trim().toLowerCase()).digest('hex') : undefined);

export async function POST(req: Request) {
  const token = process.env.META_CAPI_TOKEN;
  if (!token) return NextResponse.json({ ok: true, skipped: true });
  const b = await req.json().catch(() => ({}));
  const event = String(b.event ?? '');
  if (!ALLOWED.has(event)) return NextResponse.json({ ok: false }, { status: 400 });
  const s: any = await auth().catch(() => null);
  const email: string | undefined = s?.user?.email ?? undefined;
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || undefined;
  const user_data: Record<string, unknown> = {
    client_ip_address: ip, client_user_agent: req.headers.get('user-agent') ?? undefined,
    fbp: typeof b.fbp === 'string' ? b.fbp : undefined, fbc: typeof b.fbc === 'string' ? b.fbc : undefined,
    em: email && email.includes('@') ? [h(email)] : undefined,
    external_id: s?.uid ? [h(String(s.uid))] : undefined,
    country: typeof b.country === 'string' && /^[a-z]{2}$/i.test(b.country) ? [h(b.country)] : undefined,
  };
  const data = [{
    event_name: event, event_time: Math.floor(Date.now() / 1000), event_id: String(b.eventId ?? '').slice(0, 64) || undefined,
    action_source: 'website', event_source_url: typeof b.url === 'string' ? b.url.slice(0, 500) : undefined, user_data,
    custom_data: b.params && typeof b.params === 'object' ? b.params : undefined,
  }];
  const r = await fetch(`https://graph.facebook.com/v21.0/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ data }),
  }).catch(() => null);
  return NextResponse.json({ ok: !!r?.ok });
}
