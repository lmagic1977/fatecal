import type { Metadata } from 'next';
import AlmanacDayPage, { almanacMeta, almanacText } from '@/components/AlmanacDayPage';
import { todayFor } from '@/lib/almanacDay';
import { alternates } from '@/lib/seo';

// today's almanac (rebuilt every 30 minutes so it rolls over at midnight)
export const revalidate = 1800;

export async function generateMetadata(): Promise<Metadata> {
  const m = almanacMeta(todayFor('pt'), 'pt');
  return { title: `${almanacText.pt.todayH}: ${m.title}`, description: m.description, alternates: alternates('pt', '/almanac') };
}

export default function Page() {
  return <AlmanacDayPage lang="pt" date={todayFor('pt')} isToday />;
}
