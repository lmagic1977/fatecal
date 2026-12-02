import { CONTACT_EMAIL, FACEBOOK_URL, SHOPPING_ON } from '@/lib/site';

export default function Footer({ lang = 'en' }: { lang?: 'en' | 'zh' | 'es' | 'pt' }) {
  const L = (en: string, z: string, es: string, pt: string) => (lang === 'zh' ? z : lang === 'es' ? es : lang === 'pt' ? pt : en);
  const pre = lang === 'en' ? '' : `/${lang}`;
  return (
    <footer className="footer">
      {SHOPPING_ON && <a href="/resources">{L('Tools & affiliate disclosure', '工具与联盟披露', 'Herramientas y afiliados', 'Ferramentas e afiliados')}</a>}
      <a href={`${pre}/guides/what-is-bazi`}>{L('What is BaZi?', '什么是八字', '¿Qué es el BaZi?', 'O que é BaZi?')}</a>
      <a href={`${pre}/guides/chinese-zodiac`}>{L('Chinese zodiac by year', '生肖查询', 'Horóscopo chino por año', 'Horóscopo chinês por ano')}</a>
      <a href={`${pre}/chinese-zodiac-2027`}>{L('Chinese horoscope 2027', '2027 生肖运势', 'Horóscopo chino 2027', 'Horóscopo chinês 2027')}</a>
      <a href={`${pre}/guides/year-of-the-fire-goat-2027`}>{L('2027 Fire Goat year', '2027 火羊年', '2027 Cabra de Fuego', '2027 Cabra de Fogo')}</a>
      <a href={`${lang === 'en' ? '' : `/${lang}`}/almanac`}>{L("Today's Chinese almanac", '今日黄历', 'Almanaque chino de hoy', 'Almanaque chinês de hoje')}</a>
      <a href={`${lang === 'en' ? '' : `/${lang}`}/good-days`}>{L('Good days by month', '每月黄道吉日', 'Días propicios', 'Dias favoráveis')}</a>
      <a href="/privacy">{L('Privacy', '隐私政策', 'Privacidad', 'Privacidade')}</a>
      <a href="/terms">{L('Terms', '服务条款', 'Términos', 'Termos')}</a>
      <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer me">Facebook</a>
      <a href={`mailto:${CONTACT_EMAIL}`}>{L('Contact', '联系我们', 'Contacto', 'Contato')}</a>
      <span>© {new Date().getFullYear()} FateCal</span>
    </footer>
  );
}
