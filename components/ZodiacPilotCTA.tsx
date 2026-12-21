'use client';
import { useEffect } from 'react';
import { pilotHref, trackPilot, type Pilot } from '@/lib/growthPilot';

const copy = {
  es: { label: 'Tu horóscopo personal, gratis', text: 'Descubre tu signo, tu elemento y tu lectura de hoy. Sin registro.', button: 'Ver mi lectura gratis', note: 'Tradición cultural, no una predicción.' },
  pt: { label: 'Seu horóscopo pessoal, grátis', text: 'Descubra seu signo, seu elemento e sua leitura de hoje. Sem cadastro.', button: 'Ver minha leitura grátis', note: 'Tradição cultural, não uma previsão.' },
};

export default function ZodiacPilotCTA({ lang, pilot, compact = false }: { lang: 'es' | 'pt'; pilot: Pilot; compact?: boolean }) {
  const t = copy[lang];
  useEffect(() => { if (!compact) trackPilot(pilot, 'view'); }, [pilot, compact]);
  return (
    <aside className={compact ? 'gd-cta' : 'zodiac-pilot-cta'} aria-label={t.label}>
      <div><b>{t.label}</b><p>{t.text}</p><small>{t.note}</small></div>
      <a className="primary btnlink" href={pilotHref(lang, pilot)} onClick={() => trackPilot(pilot, 'click')}>{t.button} <span aria-hidden="true">→</span></a>
    </aside>
  );
}
