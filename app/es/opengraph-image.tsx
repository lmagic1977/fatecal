import { ANIMAL_ES } from '@/lib/engine';
import { OG_SIZE, zodiacOg } from '@/lib/ogCard';

export const alt = 'Horóscopo chino gratis en FateCal';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OG() {
  return zodiacOg('Horóscopo chino gratis', 'Tu animal, tu elemento y tu suerte de hoy: color, número y dirección.', Object.values(ANIMAL_ES), 'fatecal.com/es');
}
