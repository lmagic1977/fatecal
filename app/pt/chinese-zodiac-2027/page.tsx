import type { Metadata } from 'next';
import { Zodiac2027Hub } from '@/components/Zodiac2027Page';
import { ZT, HUB } from '@/lib/zodiac2027';
import { alternates } from '@/lib/seo';

const t = ZT.pt;
export const metadata: Metadata = { title: { absolute: t.hubTitle }, description: t.hubDesc, alternates: alternates('pt', HUB), openGraph: { title: t.hubTitle, description: t.hubDesc, type: 'article' } };

export default function Page() {
  return <Zodiac2027Hub lang="pt" />;
}
