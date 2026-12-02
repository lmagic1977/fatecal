import { Solar } from 'lunar-javascript';
import type { L } from './goodDays';
import { ANIMALS, GOAT_2027, NEUTRAL_2027, animalName, elementName, zodiacYears } from './guides';

// Per-animal 2027 (丁未 Fire Goat) pages. Everything here is computed from traditional branch
// relationships (六合, 三合, 冲, 害), the five elements and the solar-term months; no invented "luck scores".

export const ZODIAC_SLUGS = ANIMALS.map((a) => a.toLowerCase()); // rat, ox, tiger, ...
export const slugIndex = (slug: string) => ZODIAC_SLUGS.indexOf(slug);
export const HUB = '/chinese-zodiac-2027';

type Tone = 'good' | 'care' | 'own' | 'neutral';
type Rel = 'combine' | 'trine' | 'own' | 'clash' | 'harm' | 'neutral';

export function relation(a: number, b: number): Rel {
  if (a === b) return 'own';
  if ((a - b + 12) % 12 === 6) return 'clash';
  if ((a + b) % 12 === 1) return 'combine';
  if ((a + b) % 12 === 7) return 'harm';
  if (a % 4 === b % 4) return 'trine';
  return 'neutral';
}
const toneOf = (r: Rel): Tone => (r === 'combine' || r === 'trine' ? 'good' : r === 'clash' || r === 'harm' ? 'care' : r === 'own' ? 'own' : 'neutral');

// Solar-term months of the 2027 Goat year: 寅 month from 立春 2027 to 丑 month ending before 立春 2028
let MONTHS: { branch: number; start: string; end: string }[] | null = null;
export function goatMonths() {
  if (MONTHS) return MONTHS;
  const starts: string[] = [];
  let d = Solar.fromYmd(2027, 2, 1);
  const stop = Solar.fromYmd(2028, 2, 10);
  while (d.isBefore(stop)) {
    if (d.getLunar().getJie()) starts.push(d.toYmd());
    d = d.next(1);
  }
  const li = starts.findIndex((s) => s.startsWith('2027-02'));
  const list = starts.slice(li, li + 13);
  MONTHS = list.slice(0, 12).map((s, i) => ({ branch: (2 + i) % 12, start: s, end: Solar.fromYmd(+list[i + 1].slice(0, 4), +list[i + 1].slice(5, 7), +list[i + 1].slice(8, 10)).next(-1).toYmd() }));
  return MONTHS;
}

// element of each branch: 子水 丑土 寅木 卯木 辰土 巳火 午火 未土 申金 酉金 戌土 亥水
const BR_EL = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4]; // 0 wood 1 fire 2 earth 3 metal 4 water
const EL_COLORS: Record<L, string[]> = {
  en: ['green', 'red, purple', 'yellow, brown', 'white, gold', 'black, navy blue'],
  zh: ['绿色', '红色、紫色', '黄色、咖啡色', '白色、金色', '黑色、深蓝色'],
  es: ['verde', 'rojo, morado', 'amarillo, marrón', 'blanco, dorado', 'negro, azul marino'],
  pt: ['verde', 'vermelho, roxo', 'amarelo, marrom', 'branco, dourado', 'preto, azul-marinho'],
};
const EL_NUM = ['3, 8', '2, 7', '5, 0', '4, 9', '1, 6'];
const MOTHER = [4, 0, 1, 2, 3]; // element that feeds each element

// birth-year element (stem element) against the year's yin Fire
function fireRel(e: number): 'same' | 'feeds' | 'fed' | 'controlled' | 'controls' {
  if (e === 1) return 'same';
  if (e === 0) return 'feeds';      // wood feeds fire
  if (e === 2) return 'fed';        // fire feeds earth
  if (e === 3) return 'controlled'; // fire controls metal
  return 'controls';                // water controls fire
}

const T = {
  en: {
    title: (a: string) => `${a} Chinese Horoscope 2027: Fire Goat Year Forecast, Best Months & Lucky Colors | FateCal`,
    desc: (a: string, rel: string) => `2027 Chinese horoscope for the ${a}: how the ${a} gets along with the Year of the Fire Goat (${rel}), month-by-month outlook, best months, lucky colors and numbers, and compatible signs.`,
    h1: (a: string) => `${a} in 2027: Chinese horoscope for the Year of the Fire Goat`,
    lead: (a: string) => `The Year of the Fire Goat (丁未) starts on Chinese New Year, February 6, 2027 (or Li Chun, February 4, in BaZi). Here is what Chinese tradition says about the year for people born in the Year of the ${a}, month by month. It is cultural tradition, not a prediction: your full BaZi chart says much more.`,
    hYear: 'How the year treats you', hYears: 'Born in the Year of the', hEl: 'By birth element', hMonths: 'Month by month in 2027', hBest: 'Best months', hCare: 'Months to go easy',
    hLucky: 'Lucky colors and numbers', hCompat: 'Compatible signs in 2027', hFaq: 'Questions',
    thMonth: 'Month', thDates: 'Dates', thNote: 'What tradition says',
    colors: 'Colors', numbers: 'Numbers', luckyNote: 'From the element of your sign and the element that feeds it.',
    friends: 'Best allies', clashWith: 'Gives you friction',
    rel: { combine: 'Combination month: good for teamwork, deals and asking for help.', trine: 'Trine month: supportive people around you; a good time to push plans forward.', own: 'Your own branch month: lots of energy, but also stubbornness; double-check big decisions.', clash: 'Clash month: changes and travel are likely; avoid big signatures and leave buffer time.', harm: 'Harm month: watch for misunderstandings; confirm details in writing.', neutral: 'Neutral month: steady; follow your own plans.' },
    fire: { same: 'Fire like the year: confident and visible; avoid overdoing it.', feeds: 'Wood feeds the year\'s fire: generous and giving, but guard your energy and budget.', fed: 'The year\'s fire feeds your earth: support and recognition come more easily.', controlled: 'The year\'s fire presses on your metal: more pressure and discipline; a good year to build skills.', controls: 'Your water controls the year\'s fire: effort turns into results, but avoid power struggles.' },
    q1: (a: string) => `Is 2027 a good year for the ${a}?`, q2: (a: string) => `What are the best months for the ${a} in 2027?`, q3: (a: string) => `What years are the Year of the ${a}?`,
    none: 'none in particular', hubTitle: 'Chinese Horoscope 2027 for All 12 Signs: Year of the Fire Goat | FateCal', hubDesc: 'Chinese horoscope 2027 for every zodiac sign: how the Year of the Fire Goat treats the Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat, Monkey, Rooster, Dog and Pig, month by month.', hubH1: 'Chinese horoscope 2027: all 12 signs', hubLead: 'Pick your sign to see how the Year of the Fire Goat (February 6, 2027 – January 25, 2028) treats it, month by month.', cta: 'See your own day today, free', ctaH: 'Your sign is one of eight characters', ctaP: 'Enter your birthday to see your animal, your element and today\'s luck: lucky color, number and direction. Free, no sign-up.', other: 'Other signs in 2027',
  },
  zh: {
    title: (a: string) => `属${a} 2027 年运势：丁未火羊年逐月运程、幸运色与贵人生肖 | 随身吉历`,
    desc: (a: string, rel: string) => `属${a}的人 2027 丁未火羊年运势：与太岁的关系（${rel}）、逐月吉凶、最好的月份、幸运色和数字、贵人生肖。`,
    h1: (a: string) => `属${a} 2027 年运势（丁未火羊年）`,
    lead: (a: string) => `丁未火羊年从 2027 年 2 月 6 日春节开始（八字以 2 月 4 日立春为界）。下面按传统的生肖关系，逐月说说属${a}的人这一年要注意什么。这是传统文化，不是预言；你自己的八字能看得更细。`,
    hYear: '今年的整体关系', hYears: '属', hEl: '按出生年的五行', hMonths: '2027 逐月运程', hBest: '较顺的月份', hCare: '要稳一点的月份',
    hLucky: '幸运色和幸运数字', hCompat: '2027 的贵人与冲克', hFaq: '常见问题',
    thMonth: '月份', thDates: '日期', thNote: '传统说法',
    colors: '颜色', numbers: '数字', luckyNote: '按生肖地支的五行，以及生它的五行来定。',
    friends: '贵人生肖', clashWith: '容易起摩擦',
    rel: { combine: '六合月：适合合作、谈事、找人帮忙。', trine: '三合月：身边助力多，适合推进计划。', own: '本命月（自刑）：干劲足但容易固执，大决定多想一遍。', clash: '相冲月：变动、出行多，避免签大合同，时间留余地。', harm: '相害月：留意误会，细节最好白纸黑字。', neutral: '平稳月：按自己的计划走。' },
    fire: { same: '同属火：自信、有存在感，注意别用力过猛。', feeds: '木生火：付出多、人缘好，注意体力和开支。', fed: '火生土：得到支持和认可更容易。', controlled: '火克金：压力和要求多，适合练本事。', controls: '水克火：努力能见成果，但别硬碰硬。' },
    q1: (a: string) => `属${a}的人 2027 年运势好吗？`, q2: (a: string) => `属${a}的人 2027 年哪几个月比较顺？`, q3: (a: string) => `哪些年份出生的人属${a}？`,
    none: '没有特别的月份', hubTitle: '2027 十二生肖运势：丁未火羊年属鼠、牛、虎……逐月运程 | 随身吉历', hubDesc: '2027 丁未火羊年十二生肖运势大全：每个生肖与太岁的关系、逐月吉凶、幸运色和贵人生肖。', hubH1: '2027 十二生肖运势', hubLead: '选你的生肖，看丁未火羊年（2027 年 2 月 6 日至 2028 年 1 月 25 日）的逐月运程。', cta: '免费看你今天的运势', ctaH: '生肖只是八个字中的一个', ctaP: '输入生日，马上看到你的生肖、五行和今天的幸运色、数字、方位。免费，不用注册。', other: '其他生肖 2027 运势',
  },
  es: {
    title: (a: string) => `Horóscopo chino 2027 ${a}: predicciones del Año de la Cabra de Fuego, meses buenos y colores | FateCal`,
    desc: (a: string, rel: string) => `Horóscopo chino 2027 para el signo ${a}: su relación con el Año de la Cabra de Fuego (${rel}), mes a mes, mejores meses, colores y números de la suerte y signos compatibles.`,
    h1: (a: string) => `Horóscopo chino 2027 para el signo ${a}`,
    lead: (a: string) => `El Año de la Cabra de Fuego (丁未) empieza con el Año Nuevo chino, el 6 de febrero de 2027 (o con Li Chun, el 4 de febrero, en el BaZi). Esto dice la tradición china sobre el año para los nacidos en el año del ${a}, mes a mes. Es tradición cultural, no una predicción: tu carta BaZi completa dice mucho más.`,
    hYear: 'Cómo te trata el año', hYears: 'Nacidos en el año del', hEl: 'Según tu elemento de nacimiento', hMonths: 'Mes a mes en 2027', hBest: 'Mejores meses', hCare: 'Meses para ir con calma',
    hLucky: 'Colores y números de la suerte', hCompat: 'Signos compatibles en 2027', hFaq: 'Preguntas',
    thMonth: 'Mes', thDates: 'Fechas', thNote: 'Lo que dice la tradición',
    colors: 'Colores', numbers: 'Números', luckyNote: 'Según el elemento de tu signo y el elemento que lo nutre.',
    friends: 'Mejores aliados', clashWith: 'Te genera roces',
    rel: { combine: 'Mes de combinación: bueno para trabajar en equipo, cerrar tratos y pedir ayuda.', trine: 'Mes en trígono: gente que te apoya; buen momento para impulsar planes.', own: 'Mes de tu propia rama: mucha energía, pero también terquedad; revisa dos veces las grandes decisiones.', clash: 'Mes de choque: cambios y viajes probables; evita firmas importantes y deja margen.', harm: 'Mes de perjuicio: cuidado con malentendidos; confirma los detalles por escrito.', neutral: 'Mes neutral: estable; sigue tus planes.' },
    fire: { same: 'Fuego como el año: seguridad y visibilidad; no te pases.', feeds: 'La madera alimenta el fuego del año: generosidad, pero cuida tu energía y tu presupuesto.', fed: 'El fuego del año nutre tu tierra: el apoyo y el reconocimiento llegan con más facilidad.', controlled: 'El fuego del año presiona tu metal: más exigencias y disciplina; buen año para formarte.', controls: 'Tu agua controla el fuego del año: el esfuerzo da resultados, pero evita las luchas de poder.' },
    q1: (a: string) => `¿Es 2027 un buen año para el ${a}?`, q2: (a: string) => `¿Cuáles son los mejores meses de 2027 para el ${a}?`, q3: (a: string) => `¿Qué años son del ${a}?`,
    none: 'ninguno en especial', hubTitle: 'Horóscopo chino 2027 para los 12 signos: Año de la Cabra de Fuego | FateCal', hubDesc: 'Horóscopo chino 2027 para cada signo: cómo le va a la Rata, Buey, Tigre, Conejo, Dragón, Serpiente, Caballo, Cabra, Mono, Gallo, Perro y Cerdo en el Año de la Cabra de Fuego, mes a mes.', hubH1: 'Horóscopo chino 2027: los 12 signos', hubLead: 'Elige tu signo para ver cómo le trata el Año de la Cabra de Fuego (6 de febrero de 2027 – 25 de enero de 2028), mes a mes.', cta: 'Ver mi suerte de hoy, gratis', ctaH: 'Tu signo es solo uno de ocho caracteres', ctaP: 'Escribe tu fecha de nacimiento y ve tu animal, tu elemento y tu suerte de hoy: color, número y dirección de la suerte. Gratis y sin registro.', other: 'Otros signos en 2027',
  },
  pt: {
    title: (a: string) => `Horóscopo chinês 2027 ${a}: previsões do Ano da Cabra de Fogo, meses bons e cores | FateCal`,
    desc: (a: string, rel: string) => `Horóscopo chinês 2027 para o signo ${a}: a relação com o Ano da Cabra de Fogo (${rel}), mês a mês, melhores meses, cores e números da sorte e signos compatíveis.`,
    h1: (a: string) => `Horóscopo chinês 2027 para o signo ${a}`,
    lead: (a: string) => `O Ano da Cabra de Fogo (丁未) começa no Ano Novo chinês, em 6 de fevereiro de 2027 (ou no Li Chun, 4 de fevereiro, no BaZi). Veja o que a tradição chinesa diz sobre o ano para quem nasceu no ano do ${a}, mês a mês. É tradição cultural, não previsão: o seu mapa BaZi completo diz muito mais.`,
    hYear: 'Como o ano trata você', hYears: 'Nascidos no ano do', hEl: 'Pelo elemento de nascimento', hMonths: 'Mês a mês em 2027', hBest: 'Melhores meses', hCare: 'Meses para ir com calma',
    hLucky: 'Cores e números da sorte', hCompat: 'Signos compatíveis em 2027', hFaq: 'Perguntas',
    thMonth: 'Mês', thDates: 'Datas', thNote: 'O que diz a tradição',
    colors: 'Cores', numbers: 'Números', luckyNote: 'Pelo elemento do seu signo e pelo elemento que o nutre.',
    friends: 'Melhores aliados', clashWith: 'Gera atrito',
    rel: { combine: 'Mês de combinação: bom para trabalho em equipe, fechar negócios e pedir ajuda.', trine: 'Mês em trígono: gente que apoia você; bom momento para avançar planos.', own: 'Mês do seu próprio ramo: muita energia, mas também teimosia; revise duas vezes as grandes decisões.', clash: 'Mês de choque: mudanças e viagens prováveis; evite assinaturas importantes e deixe folga.', harm: 'Mês de prejuízo: cuidado com mal-entendidos; confirme os detalhes por escrito.', neutral: 'Mês neutro: estável; siga seus planos.' },
    fire: { same: 'Fogo como o ano: confiança e visibilidade; não exagere.', feeds: 'A madeira alimenta o fogo do ano: generosidade, mas cuide da sua energia e do orçamento.', fed: 'O fogo do ano nutre a sua terra: apoio e reconhecimento chegam mais fácil.', controlled: 'O fogo do ano pressiona o seu metal: mais cobrança e disciplina; bom ano para se capacitar.', controls: 'A sua água controla o fogo do ano: o esforço dá resultado, mas evite disputas de poder.' },
    q1: (a: string) => `2027 é um bom ano para o ${a}?`, q2: (a: string) => `Quais são os melhores meses de 2027 para o ${a}?`, q3: (a: string) => `Quais anos são do ${a}?`,
    none: 'nenhum em especial', hubTitle: 'Horóscopo chinês 2027 para os 12 signos: Ano da Cabra de Fogo | FateCal', hubDesc: 'Horóscopo chinês 2027 para cada signo: como vai o Rato, Boi, Tigre, Coelho, Dragão, Serpente, Cavalo, Cabra, Macaco, Galo, Cão e Porco no Ano da Cabra de Fogo, mês a mês.', hubH1: 'Horóscopo chinês 2027: os 12 signos', hubLead: 'Escolha o seu signo para ver como o Ano da Cabra de Fogo (6 de fevereiro de 2027 – 25 de janeiro de 2028) trata você, mês a mês.', cta: 'Ver minha sorte de hoje, grátis', ctaH: 'Seu signo é só um de oito caracteres', ctaP: 'Digite sua data de nascimento e veja seu animal, seu elemento e sua sorte de hoje: cor, número e direção da sorte. Grátis e sem cadastro.', other: 'Outros signos em 2027',
  },
};
export const ZT = T;

const LOCALE: Record<L, string> = { en: 'en-US', zh: 'zh-CN', es: 'es', pt: 'pt-BR' };
const fmt = (ymd: string, l: L) => new Date(`${ymd}T12:00:00Z`).toLocaleDateString(LOCALE[l], { month: 'short', day: 'numeric', timeZone: 'UTC' });
const MONTH_NAME = (ymd: string, l: L) => new Date(`${ymd}T12:00:00Z`).toLocaleDateString(LOCALE[l], { month: 'long', timeZone: 'UTC' });

export function zodiac2027(a: number, l: L) {
  const t = T[l];
  const name = animalName(a, l);
  const yearRel = GOAT_2027[a];
  const yearNote = yearRel ? yearRel.tag[l] : NEUTRAL_2027[l];
  const months = goatMonths().map((m) => {
    const r = relation(a, m.branch);
    return { ...m, rel: r, tone: toneOf(r), label: MONTH_NAME(m.start, l), dates: `${fmt(m.start, l)} – ${fmt(m.end, l)}`, note: t.rel[r] };
  });
  const years = zodiacYears(1924, 2035).filter((y) => y.a === a);
  const byEl = [0, 1, 2, 3, 4].map((e) => ({
    e, name: elementName(e * 2, l), rel: fireRel(e), note: t.fire[fireRel(e)],
    years: years.filter((y) => Math.floor(y.e / 2) === e).map((y) => y.y),
  })).filter((g) => g.years.length);
  const el = BR_EL[a];
  const colors = `${EL_COLORS[l][el]}; ${EL_COLORS[l][MOTHER[el]]}`;
  const numbers = `${EL_NUM[el]}, ${EL_NUM[MOTHER[el]]}`;
  const friends = Array.from({ length: 12 }, (_, b) => b).filter((b) => b !== a && ['combine', 'trine'].includes(relation(a, b)));
  const clash = (a + 6) % 12;
  const best = months.filter((m) => m.tone === 'good').map((m) => m.label);
  const care = months.filter((m) => m.tone === 'care').map((m) => m.label);
  return { name, yearNote, tone: yearRel?.tone ?? 'neutral', months, byEl, colors, numbers, friends, clash, best, care, years: years.map((y) => y.y) };
}
