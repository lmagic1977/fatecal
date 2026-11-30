import type { Metadata } from 'next';
import { T } from './i18n';
import { langPrefix, type L } from './goodDays';
import { PRICES } from './plans';
import { FACEBOOK_URL } from './site';

// every page exists in en / zh / es / pt, except the guides (en / zh / es)
type HL = L;
const pre = (lang: HL) => langPrefix(lang);

// hreflang + canonical for a path that exists in all three languages
export function alternates(lang: HL, path: string): Metadata['alternates'] {
  const p = path === '/' ? '' : path;
  return {
    canonical: `${pre(lang)}${p}` || '/',
    languages: { en: p || '/', 'zh-CN': `/zh${p}`, es: `/es${p}`, ...(p.startsWith('/guides') ? {} : { 'pt-BR': `/pt${p}` }), 'x-default': p || '/' },
  };
}

export const HOME_META: Record<HL, { title: string; description: string; keywords: string[] }> = {
  en: {
    title: 'FateCal: Better timing. Better plans. Powered by BaZi',
    description: 'FateCal reads your BaZi (Four Pillars) chart and your schedule, scores every plan against the Chinese almanac, and suggests a better day or hour. Feng shui directions, flying stars and an AI advisor included.',
    keywords: ['BaZi calendar', 'Four Pillars of Destiny', 'Chinese almanac', 'auspicious dates', 'good days', 'Huangli', 'feng shui', 'date selection'],
  },
  zh: {
    title: '随身吉历 FateCal：按八字和老黄历给你的日程挑好日子、好时辰',
    description: '随身吉历按你的八字（四柱）和老黄历宜忌，给每个日程打分：哪天、几点签约、搬家、出行、见客户最顺，不顺就推荐更好的时间。还有风水方位、流年飞星、语音记日程和 AI 问答。',
    keywords: ['八字日历', '黄道吉日', '老黄历', '择日', '吉日查询', '风水', '流年飞星', '随身吉历'],
  },
  es: {
    title: 'Horóscopo chino gratis: tu animal, tu elemento y tu suerte de hoy | FateCal',
    description: 'Descubre gratis tu animal del horóscopo chino y tu elemento, y mira cada día tu suerte: color, número y dirección de la suerte, qué hacer y qué evitar. Según el BaZi y el almanaque chino tradicional.',
    keywords: ['horóscopo chino', 'horóscopo chino de hoy', 'signo chino', 'calendario BaZi', 'Cuatro Pilares del Destino', 'almanaque chino', 'días propicios', 'feng shui'],
  },
  pt: {
    title: 'Horóscopo chinês grátis: seu animal, seu elemento e sua sorte de hoje | FateCal',
    description: 'Descubra grátis seu animal do horóscopo chinês e seu elemento, e veja todo dia sua sorte: cor, número e direção da sorte, o que fazer e o que evitar. Segundo o BaZi e o almanaque chinês tradicional.',
    keywords: ['horóscopo chinês', 'horóscopo chinês hoje', 'signo chinês', 'calendário BaZi', 'Quatro Pilares do Destino', 'almanaque chinês', 'dias favoráveis', 'horóscopo chinês', 'feng shui'],
  },
};

export function homeMetadata(lang: HL, path: string): Metadata {
  const m = HOME_META[lang];
  return {
    title: m.title, description: m.description, keywords: m.keywords, alternates: alternates(lang, path),
    openGraph: { title: m.title, description: m.description, url: `https://fatecal.com${pre(lang) || '/'}`, siteName: lang === 'zh' ? '随身吉历 FateCal' : 'FateCal', type: 'website', locale: lang === 'zh' ? 'zh_CN' : lang === 'es' ? 'es_ES' : lang === 'pt' ? 'pt_BR' : 'en_US' },
  };
}

// WebApplication + FAQPage structured data for the home page
export function homeJsonLd(lang: HL) {
  const faq = T[lang].lp.faq as [string, string][];
  const usd = (c: number) => (c / 100).toFixed(2);
  return [
    {
      '@context': 'https://schema.org', '@type': 'WebApplication', name: 'FateCal', alternateName: '随身吉历', url: `https://fatecal.com${pre(lang) || '/'}`,
      sameAs: [FACEBOOK_URL],
      applicationCategory: 'LifestyleApplication', operatingSystem: 'Any (web browser)', inLanguage: lang === 'zh' ? 'zh-CN' : lang === 'pt' ? 'pt-BR' : lang, description: HOME_META[lang].description,
      offers: [
        { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Basic (monthly)', price: usd(PRICES.basic.month.cents), priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Basic (yearly)', price: usd(PRICES.basic.year.cents), priceCurrency: 'USD' },
      ],
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: lang === 'zh' ? 'zh-CN' : lang === 'pt' ? 'pt-BR' : lang,
      mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ];
}
