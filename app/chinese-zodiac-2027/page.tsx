import type { Metadata } from 'next';
import { Zodiac2027Hub } from '@/components/Zodiac2027Page';
import { ZT, HUB } from '@/lib/zodiac2027';
import { alternates } from '@/lib/seo';

const t = ZT.en;
export const metadata: Metadata = { title: { absolute: t.hubTitle }, description: t.hubDesc, alternates: alternates('en', HUB), openGraph: { title: t.hubTitle, description: t.hubDesc, type: 'article' } };

export default function Page() {
  return <Zodiac2027Hub lang="en" />;
}
