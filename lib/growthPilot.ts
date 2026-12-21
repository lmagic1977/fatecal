// Fixed, non-identifying source labels for a limited SEO experiment.
export const PILOTS = ['es-hub', 'es-goat', 'pt-dog', 'pt-dragon'] as const;
export type Pilot = typeof PILOTS[number];
export const STAGES = ['view', 'click', 'read', 'save'] as const;
export type Stage = typeof STAGES[number];
export const isPilot = (x: unknown): x is Pilot => typeof x === 'string' && PILOTS.includes(x as Pilot);
export const isStage = (x: unknown): x is Stage => typeof x === 'string' && STAGES.includes(x as Stage);
export const pagePilot = (lang: string, slug?: string): Pilot | null =>
  lang === 'es' && !slug ? 'es-hub' : lang === 'es' && slug === 'goat' ? 'es-goat' :
  lang === 'pt' && slug === 'dog' ? 'pt-dog' : lang === 'pt' && slug === 'dragon' ? 'pt-dragon' : null;
export const pilotHref = (lang: 'es' | 'pt', pilot: Pilot) => `/${lang}/?fc_pilot=${pilot}#peek`;
export const PILOT_KEY = 'fatecal.growthPilot';

function privacyAllowed() {
  return typeof window !== 'undefined' && navigator.doNotTrack !== '1' && !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
}
function allowed() { return privacyAllowed() && window.location.hostname === 'fatecal.com'; }
// No analytics IDs, birthdays, email, account identifier, or full URL are sent.
// Session state contains only a fixed page label and boolean funnel markers.
export function trackPilot(pilot: Pilot, stage: Stage) {
  if (!allowed()) return;
  const key = `${PILOT_KEY}:${pilot}:${stage}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch { return; } // respect disabled storage
  void fetch('/api/growth-pilot', {
    method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
    headers: { 'content-type': 'application/json' }, body: JSON.stringify({ pilot, stage }),
  }).catch(() => {});
}
export function enterPilot(pilot: unknown) {
  if (!privacyAllowed() || !isPilot(pilot)) return;
  try { sessionStorage.setItem(PILOT_KEY, pilot); } catch { /* unavailable */ }
}
export function currentPilot(): Pilot | null {
  if (!privacyAllowed()) return null;
  try { const p = sessionStorage.getItem(PILOT_KEY); return isPilot(p) ? p : null; } catch { return null; }
}
export function pilotStage(stage: Stage) {
  const p = currentPilot(); if (p) trackPilot(p, stage);
}
export function takeRegistrationPilot() {
  if (!allowed()) return null;
  const p = currentPilot();
  if (!p) return null;
  try {
    const read = sessionStorage.getItem(`${PILOT_KEY}:${p}:read`);
    sessionStorage.removeItem(PILOT_KEY);
    return read ? p : null;
  } catch { return null; }
}
