import type { Metadata } from 'next';
import AlmanacDayPage, { almanacMeta, almanacText } from '@/components/AlmanacDayPage';
import { todayFor } from '@/lib/almanacDay';
import { alternates } from '@/lib/seo';

// today's almanac (rebuilt every 30 minutes so it rolls over at midnight)
export const revalidate = 1800;

export async function generateMetadata(): Promise<Metadata> {
  const m = almanacMeta(todayFor('es'), 'es');
  return { title: `${almanacText.es.todayH}: ${m.title}`, description: m.description, alternates: alternates('es', '/almanac') };
}

export default function Page() {
  return <AlmanacDayPage lang="es" date={todayFor('es')} isToday />;
}
