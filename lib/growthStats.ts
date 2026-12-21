import { BlobPreconditionFailedError, get, list, put } from '@vercel/blob';
import { isPilot, isStage, PILOTS, STAGES, type Pilot, type Stage } from './growthPilot';

const PREFIX = 'growth-pilot/v1/';
export const DAILY_STAGE_CAP = 500; // bound daily counter size and writes on this small experiment
const day = (d = new Date()) => d.toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
export type PilotCounts = Record<Pilot, Record<Stage, number>>;
export const emptyCounts = (): PilotCounts => Object.fromEntries(PILOTS.map(p => [p, Object.fromEntries(STAGES.map(s => [s, 0]))])) as PilotCounts;

export async function incrementPilot(pilot: Pilot, stage: Stage) {
  const path = `${PREFIX}${day()}/${pilot}/${stage}.json`;
  for (let attempt = 0; attempt < 4; attempt++) {
    const old = await get(path, { access: 'private', useCache: false });
    const n = old?.statusCode === 200 ? Number(await new Response(old.stream).text()) : 0;
    if (!Number.isInteger(n) || n < 0) throw new Error('Invalid counter');
    if (n >= DAILY_STAGE_CAP) return;
    try {
      await put(path, String(n + 1), { access: 'private', addRandomSuffix: false, contentType: 'text/plain', ttlDays: 30,
        ...(old ? { ifMatch: old.blob.etag } : { allowOverwrite: false }) });
      return;
    } catch (err) {
      // Concurrent first creation may report an existing blob; read again only in that case.
      if (!(err instanceof BlobPreconditionFailedError) && !(err instanceof Error && !old && /already exists|overwrite/i.test(err.message))) throw err;
    }
  }
  throw new Error('Counter contention');
}

export async function pilotCounts(days: string[]): Promise<PilotCounts> {
  const counts = emptyCounts(), wanted = new Set(days);
  const paths: { path: string; pilot: Pilot; stage: Stage }[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: PREFIX, cursor, limit: 1000 });
    for (const { pathname } of page.blobs) {
      const [d, p, f] = pathname.slice(PREFIX.length).split('/');
      const s = f?.replace(/\.json$/, '');
      if (wanted.has(d) && isPilot(p) && isStage(s)) paths.push({ path: pathname, pilot: p, stage: s });
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  // At most 16 daily counter objects, no individual event records.
  for (let i = 0; i < paths.length; i += 12) await Promise.all(paths.slice(i, i + 12).map(async ({ path, pilot, stage }) => {
    const r = await get(path, { access: 'private', useCache: false });
    if (!r || r.statusCode !== 200) throw new Error('Counter unavailable');
    const n = Number(await new Response(r.stream).text());
    if (!Number.isInteger(n) || n < 0) throw new Error('Invalid counter');
    counts[pilot][stage] += n;
  }));
  return counts;
}
