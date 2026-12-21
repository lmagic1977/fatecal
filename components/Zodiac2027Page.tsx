import Footer from './Footer';
import ZodiacPilotCTA from './ZodiacPilotCTA';
import { pagePilot } from '@/lib/growthPilot';
import { langPrefix, type L } from '@/lib/goodDays';
import { animalName } from '@/lib/guides';
import { HUB, ZODIAC_SLUGS, ZT, zodiac2027 } from '@/lib/zodiac2027';

const HL = (l: L) => (l === 'zh' ? 'zh-CN' : l === 'pt' ? 'pt-BR' : l);
const LANG_NAME: Record<L, string> = { en: 'English', zh: '中文', es: 'Español', pt: 'Português' };
const list = (xs: string[], l: L, none: string) => (xs.length ? xs.join(l === 'zh' ? '、' : ', ') : none);

function Shell({ lang, path, children }: { lang: L; path: string; children: React.ReactNode }) {
  const pre = langPrefix(lang);
  return (
    <main className="gd" lang={HL(lang)}>
      <header className="gd-top"><a href={pre || '/'} className="gd-brand"><img src="/logo.svg" alt="FateCal" width={130} height={32} />{lang === 'zh' && <span className="zhname">随身吉历</span>}</a></header>
      <nav className="gd-langs" aria-label="Language">
        {(['en', 'zh', 'es', 'pt'] as L[]).map((l) => <a key={l} href={`${langPrefix(l)}${path}`} hrefLang={HL(l)} aria-current={l === lang ? 'page' : undefined}>{LANG_NAME[l]}</a>)}
      </nav>
      {children}
      <Footer lang={lang} />
    </main>
  );
}

function Cta({ lang }: { lang: L }) {
  const t = ZT[lang];
  return <aside className="gd-cta"><h2>{t.ctaH}</h2><p>{t.ctaP}</p><a className="primary btnlink" href={`${langPrefix(lang)}/#peek`}>{t.cta}</a></aside>;
}

export function zodiacMeta(a: number, lang: L) {
  const t = ZT[lang], z = zodiac2027(a, lang);
  return { title: t.title(z.name), description: t.desc(z.name, z.yearNote.split(/[:：(（]/)[0].trim()) };
}

export default function Zodiac2027Page({ lang, slug }: { lang: L; slug: string }) {
  const a = ZODIAC_SLUGS.indexOf(slug);
  const t = ZT[lang], z = zodiac2027(a, lang), pre = langPrefix(lang);
  const path = `${HUB}/${slug}`;
  const pilot = pagePilot(lang, slug);
  const recent = z.years.filter((y) => y >= 1936 && y <= 2026);
  const faq = [
    { q: t.q1(z.name), a: z.yearNote },
    { q: t.q2(z.name), a: `${t.hBest}: ${list(z.best, lang, t.none)}. ${t.hCare}: ${list(z.care, lang, t.none)}.` },
    { q: t.q3(z.name), a: recent.join(', ') },
  ];
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: t.h1(z.name), inLanguage: HL(lang), author: { '@type': 'Organization', name: 'FateCal' }, publisher: { '@type': 'Organization', name: 'FateCal', logo: { '@type': 'ImageObject', url: 'https://fatecal.com/icon-512.png' } }, mainEntityOfPage: `https://fatecal.com${pre}${path}`, datePublished: '2026-12-01', dateModified: '2026-12-01' },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'FateCal', item: `https://fatecal.com${pre || '/'}` },
      { '@type': 'ListItem', position: 2, name: t.hubH1, item: `https://fatecal.com${pre}${HUB}` },
      { '@type': 'ListItem', position: 3, name: z.name, item: `https://fatecal.com${pre}${path}` },
    ] },
  ];
  return (
    <Shell lang={lang} path={path}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article>
        <p className="tiny muted"><a href={`${pre}${HUB}`}>{t.hubH1}</a> › {z.name}</p>
        <h1>{t.h1(z.name)}</h1>
        <p className="gd-intro">{t.lead(z.name)}</p>
        {pilot && (lang === 'es' || lang === 'pt') && <ZodiacPilotCTA lang={lang} pilot={pilot} />}

        <section>
          <h2>{t.hYear}</h2>
          <p className={`tone-${z.tone}`}><b>{z.yearNote}</b></p>
          <p>{t.hBest}: <b>{list(z.best, lang, t.none)}</b>. {t.hCare}: <b>{list(z.care, lang, t.none)}</b>.</p>
        </section>

        <section>
          <h2>{t.hMonths}</h2>
          <div className="gd-tablewrap"><table className="gd-table">
            <thead><tr><th>{t.thMonth}</th><th>{t.thDates}</th><th>{t.thNote}</th></tr></thead>
            <tbody>{z.months.map((m) => <tr key={m.start} className={m.tone === 'good' ? 'tone-good' : m.tone === 'care' ? 'tone-care' : ''}><td><b>{m.label}</b></td><td>{m.dates}</td><td>{m.note}</td></tr>)}</tbody>
          </table></div>
        </section>

        <section>
          <h2>{t.hEl}</h2>
          <div className="gd-tablewrap"><table className="gd-table">
            <tbody>{z.byEl.map((g) => <tr key={g.e}><td><b>{g.name}</b></td><td>{g.years.join(', ')}</td><td>{g.note}</td></tr>)}</tbody>
          </table></div>
        </section>

        <section>
          <h2>{t.hLucky}</h2>
          <p>{t.colors}: <b>{z.colors}</b> · {t.numbers}: <b>{z.numbers}</b></p>
          <p className="small muted">{t.luckyNote}</p>
        </section>

        <section>
          <h2>{t.hCompat}</h2>
          <p>{t.friends}: {z.friends.map((b, i) => <span key={b}>{i ? (lang === 'zh' ? '、' : ', ') : ''}<a href={`${pre}${HUB}/${ZODIAC_SLUGS[b]}`}>{animalName(b, lang)}</a></span>)}</p>
          <p>{t.clashWith}: <a href={`${pre}${HUB}/${ZODIAC_SLUGS[z.clash]}`}>{animalName(z.clash, lang)}</a></p>
        </section>

        <section>
          <h2>{t.hFaq}</h2>
          {faq.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
        </section>
      </article>
      {pilot && (lang === 'es' || lang === 'pt') ? <ZodiacPilotCTA lang={lang} pilot={pilot} compact /> : <Cta lang={lang} />}
      <h2>{t.other}</h2>
      <ul className="gd-months">
        {ZODIAC_SLUGS.map((s, b) => b !== a && <li key={s}><a href={`${pre}${HUB}/${s}`}>{animalName(b, lang)}</a></li>)}
        <li><a href={`${pre}/guides/year-of-the-fire-goat-2027`}>{lang === 'zh' ? '2027 火羊年总览' : lang === 'es' ? 'Guía del año 2027' : lang === 'pt' ? 'Guia do ano 2027' : '2027 Fire Goat year guide'}</a></li>
      </ul>
    </Shell>
  );
}

export function Zodiac2027Hub({ lang }: { lang: L }) {
  const t = ZT[lang], pre = langPrefix(lang);
  const pilot = pagePilot(lang);
  return (
    <Shell lang={lang} path={HUB}>
      <article>
        <h1>{t.hubH1}</h1>
        <p className="gd-intro">{t.hubLead}</p>
        {pilot && lang === 'es' && <ZodiacPilotCTA lang={lang} pilot={pilot} />}
        <div className="gd-tablewrap"><table className="gd-table"><tbody>
          {ZODIAC_SLUGS.map((s, a) => {
            const z = zodiac2027(a, lang);
            return <tr key={s} className={`tone-${z.tone}`}><td><a href={`${pre}${HUB}/${s}`}><b>{z.name}</b></a></td><td>{z.years.filter((y) => y >= 1960 && y <= 2026).join(', ')}</td><td>{z.yearNote}</td></tr>;
          })}
        </tbody></table></div>
      </article>
      {pilot && (lang === 'es' || lang === 'pt') ? <ZodiacPilotCTA lang={lang} pilot={pilot} compact /> : <Cta lang={lang} />}
    </Shell>
  );
}
