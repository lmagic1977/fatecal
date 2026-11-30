import { ANIMAL_PT } from '@/lib/engine';
import { OG_SIZE, zodiacOg } from '@/lib/ogCard';

export const alt = 'Horóscopo chinês grátis no FateCal';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OG() {
  return zodiacOg('Horóscopo chinês grátis', 'Seu animal, seu elemento e sua sorte de hoje: cor, número e direção.', Object.values(ANIMAL_PT), 'fatecal.com/pt');
}
