import { NextResponse } from 'next/server';
import { isPilot, isStage } from '@/lib/growthPilot';
import { incrementPilot } from '@/lib/growthStats';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  if (req.headers.get('sec-gpc') === '1' || req.headers.get('dnt') === '1') return new Response(null, { status: 204 });
  if (req.headers.get('origin') !== 'https://fatecal.com' || process.env.VERCEL_ENV !== 'production') return new Response(null, { status: 204 });
  const raw = await req.text();
  if (raw.length > 128) return NextResponse.json({ ok: false }, { status: 400 });
  let b;
  try { b = JSON.parse(raw); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (!b || !isPilot(b.pilot) || !isStage(b.stage) || Object.keys(b).length !== 2) return NextResponse.json({ ok: false }, { status: 400 });
  try {
    await incrementPilot(b.pilot, b.stage);
    return new Response(null, { status: 204 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
