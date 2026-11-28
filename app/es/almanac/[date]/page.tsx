import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AlmanacDayPage, { almanacMeta } from '@/components/AlmanacDayPage';
import { dateOk, shiftDate, todayFor } from '@/lib/almanacDay';
import { alternates } from '@/lib/seo';

export const dynamicParams = true;
export const revalidate = 604800;
export function generateStaticParams() { const t = todayFor('es'); return Array.from({ length: 21 }, (_, i) => ({ date: shiftDate(t, i - 3) })); }

export async function generateMetadata({ params }: { params: Promise<{ date: string }> }): Promise<Metadata> {
  const { date } = await params;
  if (!dateOk(date)) return {};
  return { ...almanacMeta(date, 'es'), alternates: alternates('es', `/almanac/${date}`) };
}

export default async function Page({ params }: { params: Promise<{ date: string }> }) {
  const { date } = await params;
  if (!dateOk(date)) notFound();
  return <AlmanacDayPage lang="es" date={date} />;
}
