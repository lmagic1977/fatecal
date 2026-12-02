import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Zodiac2027Page, { zodiacMeta } from '@/components/Zodiac2027Page';
import { HUB, ZODIAC_SLUGS } from '@/lib/zodiac2027';
import { alternates } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() { return ZODIAC_SLUGS.map((animal) => ({ animal })); }

export async function generateMetadata({ params }: { params: Promise<{ animal: string }> }): Promise<Metadata> {
  const { animal } = await params;
  const a = ZODIAC_SLUGS.indexOf(animal);
  if (a < 0) return {};
  const m = zodiacMeta(a, 'es');
  return { title: { absolute: m.title }, description: m.description, alternates: alternates('es', `${HUB}/${animal}`), openGraph: { title: m.title, description: m.description, type: 'article' } };
}

export default async function Page({ params }: { params: Promise<{ animal: string }> }) {
  const { animal } = await params;
  if (!ZODIAC_SLUGS.includes(animal)) notFound();
  return <Zodiac2027Page lang="es" slug={animal} />;
}
