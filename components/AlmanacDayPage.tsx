import Footer from './Footer';
import { Head, LangLinks } from './GoodDaysPage';
import { GD_ACTS, langPrefix, type L } from '@/lib/goodDays';
import { almanacDay, dateLabel, shiftDate } from '@/lib/almanacDay';

// Public page: the traditional Chinese almanac (黄历) for one day, in en / zh / es / pt.
const S = {
  en: {
    title: (dl: string) => `Chinese Almanac ${dl}: Good & Bad Activities, Lucky Hours | FateCal`,
    h1: (dl: string) => `Chinese almanac for ${dl}`,
    desc: (dl: string, yi: string) => `Huangli for ${dl}: what the day suits (${yi}) and what to avoid, lucky hours, clash and lucky directions from the traditional Chinese almanac.`,
    todayH: "Today's Chinese almanac", lunar: 'Lunar date', pillars: 'Year · month · day pillars', yearOf: (a: string) => `Year of the ${a}`, officer: 'Day officer',
    yi: 'Good for', ji: 'Avoid', acts: 'Quick check', okFor: 'Good day for', notFor: 'Not a good day for',
    clash: (a: string, s: string) => `Clashes with the ${a}; the sha (bad) direction is ${s}. People born in the Year of the ${a} should keep a low profile.`,
    dirs: 'Lucky directions', xi: 'Joy', cai: 'Wealth', fu: 'Blessing', hours: 'Lucky and unlucky hours', lucky: 'Lucky', unlucky: 'Unlucky', hourOf: (a: string) => `${a} hour`,
    fest: 'Festivals and solar terms',
    sum: (a: any, dl: string, yi: string, ji: string) => `${dl} is lunar ${a.lunar} in the ${a.yearGz} year (Year of the ${a.yearAnimal}), ${a.monthGz} month, ${a.dayGz} day. It is a "${a.officerName}" day. The almanac says it suits ${yi || 'routine matters only'} and advises against ${ji || 'nothing in particular'}.`,
    ctaH: 'Is it a good day for YOU?', ctaP: 'The almanac is the same for everyone. FateCal adds your BaZi birth chart and your calendar, scores each plan, and suggests a better day or hour.', cta: 'Get my personal reading, free',
    prev: 'Previous day', next: 'Next day', month: 'Good days this month', note: 'Traditional culture, not science. Use it as one consideration, after real-world facts and professional advice.',
  },
  zh: {
    title: (dl: string) => `${dl}黄历查询：宜忌、吉时、冲煞、财神方位 | 随身吉历`,
    h1: (dl: string) => `${dl}黄历`,
    desc: (dl: string, yi: string) => `${dl}老黄历：今日宜${yi}，附忌、吉时凶时、冲煞、喜神财神方位、彭祖百忌、胎神占方。`,
    todayH: '今日黄历', lunar: '农历', pillars: '干支', yearOf: (a: string) => `属${a}年`, officer: '建除十二值',
    yi: '宜', ji: '忌', acts: '常见事项速查', okFor: '适合', notFor: '不宜',
    clash: (a: string, s: string) => `冲${a}，煞${s}。属${a}的人今天宜低调行事。`,
    dirs: '吉神方位', xi: '喜神', cai: '财神', fu: '福神', hours: '时辰吉凶', lucky: '吉', unlucky: '凶', hourOf: (a: string) => `${a}时`,
    fest: '节日与节气',
    sum: (a: any, dl: string, yi: string, ji: string) => `${dl}，农历${a.lunar}，${a.yearGz}年（属${a.yearAnimal}）${a.monthGz}月${a.dayGz}日，建除十二值为「${a.officer}」日，日纳音${a.extra.nayin}，值${a.extra.tianshen}（${a.extra.tianshenLuck}）。宜：${yi || '诸事不宜，宜日常事务'}；忌：${ji || '无特别禁忌'}。`,
    ctaH: '这天适不适合你？', ctaP: '黄历对每个人都一样。随身吉历结合你的八字和日程，给每件事打分，不合适时推荐更好的日子和时辰。', cta: '免费查我的专属吉日',
    prev: '前一天', next: '后一天', month: '本月黄道吉日', note: '传统文化参考，不是科学，请优先考虑实际情况和专业意见。',
  },
  es: {
    title: (dl: string) => `Almanaque chino ${dl}: actividades propicias y horas de suerte | FateCal`,
    h1: (dl: string) => `Almanaque chino del ${dl}`,
    desc: (dl: string, yi: string) => `Huangli del ${dl}: para qué es bueno el día (${yi}), qué evitar, horas de suerte, choque y direcciones según el almanaque chino tradicional.`,
    todayH: 'Almanaque chino de hoy', lunar: 'Fecha lunar', pillars: 'Pilares de año · mes · día', yearOf: (a: string) => `Año del ${a}`, officer: 'Oficial del día',
    yi: 'Bueno para', ji: 'Evitar', acts: 'Consulta rápida', okFor: 'Buen día para', notFor: 'No es buen día para',
    clash: (a: string, s: string) => `Choca con el ${a}; la dirección sha es el ${s}. Los nacidos en el año del ${a} deben ir con calma.`,
    dirs: 'Direcciones de suerte', xi: 'Alegría', cai: 'Riqueza', fu: 'Bendición', hours: 'Horas de suerte y de mala suerte', lucky: 'Buena', unlucky: 'Mala', hourOf: (a: string) => `Hora del ${a}`,
    fest: 'Festividades y términos solares',
    sum: (a: any, dl: string, yi: string, ji: string) => `El ${dl} es el día lunar ${a.lunar}, año ${a.yearGz} (año del ${a.yearAnimal}), mes ${a.monthGz}, día ${a.dayGz}. Es un día de «${a.officerName}». El almanaque dice que es bueno para ${yi || 'asuntos de rutina'} y desaconseja ${ji || 'nada en especial'}.`,
    ctaH: '¿Es un buen día para TI?', ctaP: 'El almanaque es igual para todos. FateCal añade tu carta BaZi y tu agenda, puntúa cada plan y sugiere un día u hora mejor.', cta: 'Ver mi lectura personal gratis',
    prev: 'Día anterior', next: 'Día siguiente', month: 'Días propicios del mes', note: 'Cultura tradicional, no ciencia. Úsalo como un dato más, después de los hechos y el consejo profesional.',
  },
  pt: {
    title: (dl: string) => `Almanaque chinês ${dl}: atividades favoráveis e horas de sorte | FateCal`,
    h1: (dl: string) => `Almanaque chinês de ${dl}`,
    desc: (dl: string, yi: string) => `Huangli de ${dl}: para que o dia é bom (${yi}), o que evitar, horas de sorte, choque e direções segundo o almanaque chinês tradicional.`,
    todayH: 'Almanaque chinês de hoje', lunar: 'Data lunar', pillars: 'Pilares de ano · mês · dia', yearOf: (a: string) => `Ano do ${a}`, officer: 'Oficial do dia',
    yi: 'Bom para', ji: 'Evitar', acts: 'Consulta rápida', okFor: 'Bom dia para', notFor: 'Não é um bom dia para',
    clash: (a: string, s: string) => `Choca com o ${a}; a direção sha é o ${s}. Quem nasceu no ano do ${a} deve ir com calma.`,
    dirs: 'Direções de sorte', xi: 'Alegria', cai: 'Riqueza', fu: 'Bênção', hours: 'Horas de sorte e de azar', lucky: 'Boa', unlucky: 'Ruim', hourOf: (a: string) => `Hora do ${a}`,
    fest: 'Festividades e termos solares',
    sum: (a: any, dl: string, yi: string, ji: string) => `${dl} é o dia lunar ${a.lunar}, ano ${a.yearGz} (ano do ${a.yearAnimal}), mês ${a.monthGz}, dia ${a.dayGz}. É um dia de «${a.officerName}». O almanaque diz que é bom para ${yi || 'assuntos de rotina'} e desaconselha ${ji || 'nada em especial'}.`,
    ctaH: 'É um bom dia para VOCÊ?', ctaP: 'O almanaque é igual para todos. O FateCal acrescenta seu mapa BaZi e sua agenda, dá nota a cada plano e sugere um dia ou horário melhor.', cta: 'Ver minha leitura pessoal grátis',
    prev: 'Dia anterior', next: 'Próximo dia', month: 'Dias favoráveis do mês', note: 'Cultura tradicional, não ciência. Use como mais um dado, depois dos fatos e da orientação profissional.',
  },
};
export const almanacText = S;

export function almanacMeta(date: string, lang: L) {
  const a = almanacDay(date, lang), dl = dateLabel(a, lang), sep = lang === 'zh' ? '、' : ', ';
  return { title: S[lang].title(dl), description: S[lang].desc(dl, a.yi.slice(0, 5).join(sep)) };
}

export default function AlmanacDayPage({ lang, date, isToday = false }: { lang: L; date: string; isToday?: boolean }) {
  const t = S[lang], a = almanacDay(date, lang), dl = dateLabel(a, lang), p = langPrefix(lang);
  const sep = lang === 'zh' ? '、' : ', ';
  const actName = (k: string) => { const x = GD_ACTS.find((g) => g.key === k)!; return `${x.emoji} ${x[lang]}`; };
  const ld = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'FateCal', item: `https://fatecal.com${p || '/'}` },
      { '@type': 'ListItem', position: 2, name: t.todayH, item: `https://fatecal.com${p}/almanac` },
      { '@type': 'ListItem', position: 3, name: t.h1(dl), item: `https://fatecal.com${p}/almanac/${date}` },
    ],
  };
  const ym = date.slice(0, 7);
  return (
    <main className="gd" lang={lang === 'zh' ? 'zh-CN' : lang === 'pt' ? 'pt-BR' : lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Head lang={lang} />
      <LangLinks lang={lang} path={isToday ? '/almanac' : `/almanac/${date}`} />
      {isToday && <p className="gd-kicker">{t.todayH}</p>}
      <h1>{t.h1(dl)}</h1>
      <p className="gd-intro">{t.sum(a, dl, a.yi.slice(0, 6).join(sep), a.ji.slice(0, 5).join(sep))}</p>

      <div className="al-facts">
        <div><span>{t.lunar}</span><b>{a.lunar}</b></div>
        <div><span>{t.pillars}</span><b className="han">{a.yearGz} · {a.monthGz} · {a.dayGz}</b><small>{t.yearOf(a.yearAnimal)}</small></div>
        <div><span>{t.officer}</span><b>{lang === 'zh' ? `${a.officer}日` : `${a.officerName} (${a.officer})`}</b></div>
      </div>

      <div className="al-yiji">
        <section className="al-yi"><h2>{t.yi}</h2><p>{a.yi.length ? a.yi.join(sep) : '—'}</p></section>
        <section className="al-ji"><h2>{t.ji}</h2><p>{a.ji.length ? a.ji.join(sep) : '—'}</p></section>
      </div>

      {(a.good.length > 0 || a.bad.length > 0) && (
        <section className="gd-act"><h3>{t.acts}</h3>
          {a.good.length > 0 && <p>✅ {t.okFor}: {a.good.map(actName).join(sep)}</p>}
          {a.bad.length > 0 && <p>⛔ {t.notFor}: {a.bad.map(actName).join(sep)}</p>}
        </section>
      )}

      <h2>{t.dirs}</h2>
      <div className="al-dirs">
        <div><b>{a.xi}</b><span>{t.xi}{lang !== 'zh' && ' (喜神)'}</span></div>
        <div><b>{a.cai}</b><span>{t.cai}{lang !== 'zh' && ' (财神)'}</span></div>
        <div><b>{a.fu}</b><span>{t.fu}{lang !== 'zh' && ' (福神)'}</span></div>
      </div>
      <p>⚠️ {t.clash(a.clashAnimal, a.sha)}</p>
      {lang === 'zh' && <p className="small muted">彭祖百忌：{a.extra.pengzu}　胎神占方：{a.extra.tai}　星宿：{a.extra.xiu}宿（{a.extra.xiuLuck}）</p>}

      <aside className="gd-cta">
        <h2>{t.ctaH}</h2>
        <p>{t.ctaP}</p>
        <a className="primary btnlink" href={`${p}/`}>{t.cta}</a>
      </aside>

      <h2>{t.hours}</h2>
      <div className="gd-tablewrap">
        <table className="gd-table">
          <tbody>
            {a.hours.map((h) => (
              <tr key={h.range} className={h.lucky ? 'tone-good' : 'tone-care'}>
                <td><b>{h.range}</b></td>
                <td>{t.hourOf(h.animal)} · <span className="han">{h.gz}</span></td>
                <td><b>{h.lucky ? t.lucky : t.unlucky}</b>{lang === 'zh' && ` · ${h.god}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {a.festivals.length > 0 && <><h2>{t.fest}</h2><p>{a.festivals.join(sep)}</p></>}

      <nav className="gd-nav">
        <a href={`${p}/almanac/${shiftDate(date, -1)}`} rel="prev">← {t.prev}</a>
        <a href={`${p}/good-days/${ym}`}>{t.month}</a>
        <a href={`${p}/almanac/${shiftDate(date, 1)}`} rel="next">{t.next} →</a>
      </nav>
      <p className="tiny">{t.note}</p>
      <Footer lang={lang} />
    </main>
  );
}
