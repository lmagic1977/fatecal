import { Solar } from 'lunar-javascript';
import { GD_ACTS, MONTH_NAMES, gloss, wdFull, wdName, type L } from './goodDays';
import { ANIMAL, DIR } from './dailyTips';

// One day of the traditional Chinese almanac (黄历), for the public /almanac/YYYY-MM-DD pages.

export const dateOk = (d: string) => /^20(2[5-9]|30)-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(d) && !isNaN(Date.parse(`${d}T12:00:00Z`)) && new Date(`${d}T12:00:00Z`).toISOString().slice(0, 10) === d;
export const shiftDate = (d: string, k: number) => { const t = new Date(`${d}T12:00:00Z`); t.setUTCDate(t.getUTCDate() + k); return t.toISOString().slice(0, 10); };
/** today's date where most readers of that language are (China for zh, the Americas otherwise) */
export const todayFor = (lang: L, now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: lang === 'zh' ? 'Asia/Shanghai' : lang === 'pt' ? 'America/Sao_Paulo' : 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);

const OFFICER: Record<string, Record<L, string>> = {
  建: { zh: '建', en: 'Establish', es: 'Establecer', pt: 'Estabelecer' }, 除: { zh: '除', en: 'Remove', es: 'Eliminar', pt: 'Remover' },
  满: { zh: '满', en: 'Full', es: 'Lleno', pt: 'Cheio' }, 平: { zh: '平', en: 'Balance', es: 'Equilibrio', pt: 'Equilíbrio' },
  定: { zh: '定', en: 'Stable', es: 'Estable', pt: 'Estável' }, 执: { zh: '执', en: 'Initiate', es: 'Iniciar', pt: 'Iniciar' },
  破: { zh: '破', en: 'Destruction', es: 'Ruptura', pt: 'Ruptura' }, 危: { zh: '危', en: 'Danger', es: 'Peligro', pt: 'Perigo' },
  成: { zh: '成', en: 'Success', es: 'Éxito', pt: 'Sucesso' }, 收: { zh: '收', en: 'Receive', es: 'Recibir', pt: 'Receber' },
  开: { zh: '开', en: 'Open', es: 'Apertura', pt: 'Abertura' }, 闭: { zh: '闭', en: 'Close', es: 'Cierre', pt: 'Fechamento' },
};
const HOUR_ANIMAL = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];
const HOUR_RANGE = ['23:00–00:59', '01:00–02:59', '03:00–04:59', '05:00–06:59', '07:00–08:59', '09:00–10:59', '11:00–12:59', '13:00–14:59', '15:00–16:59', '17:00–18:59', '19:00–20:59', '21:00–22:59'];

export interface AlmanacDay {
  date: string; y: number; m: number; d: number; wd: number;
  lunar: string; yearGz: string; monthGz: string; dayGz: string; yearAnimal: string;
  officer: string; officerName: string; yi: string[]; ji: string[]; yiRaw: string[]; jiRaw: string[];
  clashAnimal: string; sha: string; xi: string; cai: string; fu: string;
  hours: { branch: string; animal: string; range: string; gz: string; lucky: boolean; god: string }[];
  good: string[]; bad: string[]; // GD_ACTS keys
  festivals: string[];
  extra: { nayin: string; xiu: string; xiuLuck: string; pengzu: string; tai: string; tianshen: string; tianshenLuck: string };
}

export function almanacDay(date: string, lang: L): AlmanacDay {
  const [y, m, d] = date.split('-').map(Number);
  const solar = Solar.fromYmd(y, m, d), l = solar.getLunar();
  const yiRaw: string[] = l.getDayYi(), jiRaw: string[] = l.getDayJi();
  const dir = (x: string) => (lang === 'zh' ? x : DIR[x]?.[lang] ?? x);
  const an = (x: string) => (lang === 'zh' ? x : ANIMAL[x]?.[lang] ?? x);
  const times = l.getTimes().slice(0, 12);
  const clashA = l.getDayChongShengXiao();
  const festivals = [...l.getFestivals(), ...solar.getFestivals(), ...(l.getJieQi() ? [l.getJieQi()] : [])];
  const officer = l.getZhiXing();
  return {
    date, y, m, d, wd: solar.getWeek(),
    lunar: `${l.getMonthInChinese()}月${l.getDayInChinese()}`, yearGz: l.getYearInGanZhi(), monthGz: l.getMonthInGanZhi(), dayGz: l.getDayInGanZhi(),
    yearAnimal: an(l.getYearShengXiao()), officer, officerName: OFFICER[officer]?.[lang] ?? officer,
    yi: yiRaw.map((w) => gloss(w, lang)), ji: jiRaw.map((w) => gloss(w, lang)), yiRaw, jiRaw,
    clashAnimal: an(clashA), sha: dir(l.getDaySha()),
    xi: dir(l.getDayPositionXiDesc()), cai: dir(l.getDayPositionCaiDesc()), fu: dir(l.getDayPositionFuDesc()),
    hours: times.map((t: any, i: number) => ({ branch: t.getGanZhi()[1], animal: an(HOUR_ANIMAL[i]), range: HOUR_RANGE[i], gz: t.getGanZhi(), lucky: t.getTianShenLuck() === '吉', god: t.getTianShen() })),
    good: GD_ACTS.filter((a) => a.yi.some((w) => yiRaw.includes(w)) && !a.yi.some((w) => jiRaw.includes(w))).map((a) => a.key),
    bad: GD_ACTS.filter((a) => a.yi.some((w) => jiRaw.includes(w))).map((a) => a.key),
    festivals,
    extra: { nayin: l.getDayNaYin(), xiu: l.getXiu(), xiuLuck: l.getXiuLuck(), pengzu: `${l.getPengZuGan()} ${l.getPengZuZhi()}`, tai: l.getDayPositionTai(), tianshen: l.getDayTianShen(), tianshenLuck: l.getDayTianShenLuck() },
  };
}

export const dateLabel = (a: { y: number; m: number; d: number; wd: number }, lang: L) =>
  lang === 'zh' ? `${a.y}年${a.m}月${a.d}日 ${wdName(a.wd, lang)}`
    : lang === 'en' ? `${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][a.wd]}, ${MONTH_NAMES.en[a.m - 1]} ${a.d}, ${a.y}`
    : `${wdFull(a.wd, lang)}, ${a.d} de ${MONTH_NAMES[lang][a.m - 1]} de ${a.y}`;
