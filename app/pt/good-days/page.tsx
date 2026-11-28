import type { Metadata } from 'next';
import { GoodDaysHub, gdText } from '@/components/GoodDaysPage';
import { alternates } from '@/lib/seo';

export const metadata: Metadata = { title: `${gdText.pt.hubH} | FateCal`, description: gdText.pt.hubP, alternates: alternates('pt', '/good-days') };
export const revalidate = 86400;

export default function Page() {
  return <GoodDaysHub lang="pt" />;
}
