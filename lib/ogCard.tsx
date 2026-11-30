import { ImageResponse } from 'next/og';
import { ICON } from './ogIcon';

export const OG_SIZE = { width: 1200, height: 630 };

// Share preview for WhatsApp / Instagram / Facebook links: big headline, the 12 animals, the address.
export function zodiacOg(title: string, sub: string, animals: string[], url: string) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #6D5DF5 0%, #9A6BF0 55%, #F08BA8 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', fontFamily: 'Georgia, serif', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <img src={ICON} width={84} height={84} alt="" style={{ borderRadius: 20 }} />
          <div style={{ fontSize: 48, fontWeight: 700 }}>FateCal</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 1050 }}>{title}</div>
          <div style={{ fontSize: 36, marginTop: 20, opacity: 0.92, maxWidth: 1050 }}>{sub}</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          {animals.map((a) => <div key={a} style={{ fontSize: 24, padding: '6px 16px', borderRadius: 999, background: 'rgba(255,255,255,.18)', display: 'flex' }}>{a}</div>)}
          <div style={{ fontSize: 30, fontWeight: 700, marginLeft: 'auto', display: 'flex' }}>{url}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
