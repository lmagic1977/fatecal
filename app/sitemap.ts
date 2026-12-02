import type { MetadataRoute } from 'next';
import { SITE_URL, SHOPPING_ON } from '@/lib/site';
import { featuredMonths } from '@/lib/goodDays';
import { GUIDE_SLUGS } from '@/lib/guides';
import { HUB, ZODIAC_SLUGS } from '@/lib/zodiac2027';
import { shiftDate, todayFor } from '@/lib/almanacDay';

const LANGS4 = ['', '/zh', '/es', '/pt'];    // everything else
const alt = (p: string) => ({ languages: { en: `${SITE_URL}${p || '/'}`, 'zh-CN': `${SITE_URL}/zh${p}`, es: `${SITE_URL}/es${p}` } });
const alt4 = (p: string) => ({ languages: { ...alt(p).languages, 'pt-BR': `${SITE_URL}/pt${p}` } });

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const out: MetadataRoute.Sitemap = [];
  for (const l of LANGS4) out.push({ url: `${SITE_URL}${l || '/'}`, changeFrequency: 'weekly', priority: 1, lastModified: now, alternates: alt4('') });
  for (const l of LANGS4) out.push({ url: `${SITE_URL}${l}/almanac`, changeFrequency: 'daily', priority: 0.9, lastModified: now, alternates: alt4('/almanac') });
  for (const l of LANGS4) out.push({ url: `${SITE_URL}${l}/good-days`, changeFrequency: 'monthly', priority: 0.8, lastModified: now, alternates: alt4('/good-days') });
  for (const g of GUIDE_SLUGS) for (const l of LANGS4) out.push({ url: `${SITE_URL}${l}/guides/${g}`, changeFrequency: 'monthly', priority: 0.8, lastModified: now, alternates: alt4(`/guides/${g}`) });
  for (const p of [HUB, ...ZODIAC_SLUGS.map((z) => `${HUB}/${z}`)]) for (const l of LANGS4) out.push({ url: `${SITE_URL}${l}${p}`, changeFrequency: 'monthly', priority: 0.85, lastModified: now, alternates: alt4(p) });
  for (const ym of featuredMonths()) for (const l of LANGS4) out.push({ url: `${SITE_URL}${l}/good-days/${ym}`, changeFrequency: 'monthly', priority: 0.7, alternates: alt4(`/good-days/${ym}`) });
  // one page per day: the last week through the next year
  const t0 = todayFor('en');
  for (let i = -7; i <= 365; i++) { const d = shiftDate(t0, i); for (const l of LANGS4) out.push({ url: `${SITE_URL}${l}/almanac/${d}`, changeFrequency: 'yearly', priority: 0.6, alternates: alt4(`/almanac/${d}`) }); }
  for (const p of ['/privacy', '/terms', ...(SHOPPING_ON ? ['/resources'] : [])]) out.push({ url: `${SITE_URL}${p}`, changeFrequency: 'yearly', priority: 0.2 });
  return out;
}
