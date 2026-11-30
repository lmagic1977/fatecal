import { ImageResponse } from 'next/og';

export const alt = 'FateCal: pick a good time for what matters';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

import { ICON } from '@/lib/ogIcon';

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #F6F4FD 0%, #ECE9FF 60%, #FFE3D3 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '80px', fontFamily: 'Georgia, serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <img src={ICON} width={120} height={120} alt="" />
          <div style={{ fontSize: 96, fontWeight: 700, color: '#1D1A33' }}>FateCal</div>
        </div>
        <div style={{ fontSize: 52, color: '#6D5DF5', marginTop: 40, maxWidth: 1000 }}>Better timing. Better plans.</div>
        <div style={{ fontSize: 32, color: '#5B5876', marginTop: 16, maxWidth: 1000 }}>Powered by BaZi.</div>
      </div>
    ),
    size,
  );
}
