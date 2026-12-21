'use client';
// Free first reading on the landing page: birthday in, zodiac animal + element + today's luck out.
// No account needed. The birthday is kept on this device so sign-up can pre-fill it.
import { useState } from 'react';
import { ANIMAL_ES, ANIMAL_PT, BRANCH, ELEMENT_NAME, STEM, computeChart, scoreDay } from '@/lib/engine';
import { dailyTips } from '@/lib/dailyTips';
import { T, type Lang } from '@/lib/i18n';
import { trackMeta } from '@/lib/meta';
import { currentPilot, pilotStage } from '@/lib/growthPilot';

export const PEEK_KEY = 'fatecal.peek';

const S = {
  en: { k: 'Free · no sign-up', h: 'Your Chinese zodiac and today\'s luck', date: 'Your date of birth', go: 'Show me', you: 'You are a', today: 'Today for you', color: 'Lucky color', num: 'Lucky numbers', dir: 'Lucky direction', avoid: 'Go easy on', clash: 'People born in the year of the', clash2: 'should keep a low profile today.', save: 'Get this every morning, free', saveP: 'Create a free account to save your chart and see every day, the best hours, and your calendar.', again: 'Try another date' },
  zh: { k: '免费 · 不用注册', h: '你的生肖和今天的运势', date: '你的出生日期', go: '马上看', you: '你是', today: '你今天', color: '幸运色', num: '幸运数字', dir: '吉方', avoid: '少往', clash: '属', clash2: '的人今天低调一点。', save: '每天早上免费收到', saveP: '免费注册，保存你的八字，天天看运势、好时辰和日程提醒。', again: '换个日期' },
  es: { k: 'Gratis · sin registro', h: 'Tu signo chino y tu suerte de hoy', date: 'Tu fecha de nacimiento', go: 'Ver mi suerte', you: 'Eres', today: 'Tu día de hoy', color: 'Color de la suerte', num: 'Números de la suerte', dir: 'Dirección de la suerte', avoid: 'Evita ir hacia el', clash: 'Los nacidos en el año del', clash2: 'deben ir con calma hoy.', save: 'Recíbelo gratis cada mañana', saveP: 'Crea tu cuenta gratis para guardar tu carta y ver cada día tu suerte, las mejores horas y tu agenda.', again: 'Probar otra fecha' },
  pt: { k: 'Grátis · sem cadastro', h: 'Seu signo chinês e sua sorte de hoje', date: 'Sua data de nascimento', go: 'Ver minha sorte', you: 'Você é', today: 'Seu dia hoje', color: 'Cor da sorte', num: 'Números da sorte', dir: 'Direção da sorte', avoid: 'Evite ir para o', clash: 'Quem nasceu no ano do', clash2: 'deve ir com calma hoje.', save: 'Receba grátis toda manhã', saveP: 'Crie sua conta grátis para guardar seu mapa e ver todo dia sua sorte, os melhores horários e sua agenda.', again: 'Tentar outra data' },
} as const;

const EMOJI: Record<string, string> = { Rat: '🐀', Ox: '🐂', Tiger: '🐅', Rabbit: '🐇', Dragon: '🐉', Snake: '🐍', Horse: '🐎', Goat: '🐐', Monkey: '🐒', Rooster: '🐓', Dog: '🐕', Pig: '🐖' };

type Result = { animal: string; emoji: string; han: string; element: string; score: number; verdict: string; vk: string; kind: string; color: string; nums: string; dir: string; avoid: string; clash: string };

function read(date: string, lang: Lang): Result {
  const [y, m, d] = date.split('-').map(Number);
  const chart = computeChart({ year: y, month: m, day: d, hour: 12, minute: 0, hourUnknown: true });
  const yp = chart.pillars[0];
  const en = BRANCH[yp.branch].animal;
  const animal = lang === 'zh' ? BRANCH[yp.branch].zh : lang === 'es' ? ANIMAL_ES[en] : lang === 'pt' ? ANIMAL_PT[en] : en;
  const today = new Date();
  const sum = scoreDay(chart, today);
  const tips = dailyTips(chart, today, sum.verdict, lang);
  const best = tips.lucky.find((l) => /财|Wealth|Riqueza/.test(l.label)) ?? tips.lucky[0];
  return {
    animal, emoji: EMOJI[en] ?? '✨', han: yp.stem + yp.branch, element: ELEMENT_NAME[STEM[yp.stem].el][lang],
    score: sum.score, verdict: T[lang][sum.verdict], vk: sum.verdict, kind: tips.kind, color: tips.colors, nums: tips.numbers,
    dir: best ? `${best.dir} · ${best.label}` : '', avoid: tips.avoidDir, clash: tips.clashAnimal,
  };
}

export default function QuickPeek({ lang, onSave }: { lang: Lang; onSave: () => void }) {
  const s = S[lang];
  const [date, setDate] = useState('');
  const [r, setR] = useState<Result | null>(null);
  const ok = /^\d{4}-\d{2}-\d{2}$/.test(date) && +date.slice(0, 4) >= 1900;
  return (
    <section id="peek" className="peek card" aria-label={s.h}>
      <div className="eyebrow sm">{s.k}</div>
      <h2 className="display sm">{s.h}</h2>
      {!r ? (
        <form className="stack" onSubmit={(e) => {
          e.preventDefault(); if (!ok) return;
          setR(read(date, lang));
          try { localStorage.setItem(PEEK_KEY, date); } catch { /* ignore */ }
          pilotStage('read');
          trackMeta('ViewContent', { content_name: 'free_reading' });
        }}>
          <label>{s.date}<input type="date" required value={date} min="1900-01-01" max="2100-12-31" onChange={(e) => setDate(e.target.value)} /></label>
          <button className="primary" disabled={!ok}>{s.go}</button>
        </form>
      ) : (
        <div className="stack" aria-live="polite">
          <div className="peek-who"><span className="peek-emoji" aria-hidden>{r.emoji}</span><div><div className="tiny">{s.you}</div><b>{lang === 'zh' ? `属${r.animal} · ${r.element}` : `${r.animal} · ${r.element}`}</b> <span className="han muted">{r.han}</span></div></div>
          <div className="row between"><b>{s.today}</b><span className={`vpill ${r.vk}`}>{r.score} · {r.verdict}</span></div>
          <p className="small">{r.kind}</p>
          <ul className="peek-list small">
            <li><span className="muted">{s.color}</span> <b>{r.color}</b></li>
            <li><span className="muted">{s.num}</span> <b>{r.nums}</b></li>
            {r.dir && <li><span className="muted">{s.dir}</span> <b>{r.dir}</b></li>}
            {r.avoid && <li><span className="muted">{s.avoid}</span> <b>{r.avoid}</b></li>}
          </ul>
          {r.clash && <p className="tiny muted">{s.clash} {r.clash} {s.clash2}</p>}
          <button className="primary" onClick={() => { pilotStage('save'); onSave(); }}>{currentPilot() && lang === 'es' ? 'Guardar mi carta gratis' : currentPilot() && lang === 'pt' ? 'Salvar meu mapa grátis' : s.save} →</button>
          <p className="tiny muted">{s.saveP}</p>
          <button className="link" onClick={() => setR(null)}>{s.again}</button>
        </div>
      )}
    </section>
  );
}
