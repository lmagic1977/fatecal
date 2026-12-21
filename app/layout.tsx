import type { Metadata, Viewport } from 'next';
import './globals.css';
import MetaPixel from '@/components/MetaPixel';

export const metadata: Metadata = {
  metadataBase: new URL('https://fatecal.com'),
  title: 'FateCal: Better timing. Better plans. Powered by BaZi',
  description: 'FateCal reads your BaZi chart and your schedule, and tells you when to do what.',
  openGraph: { title: 'FateCal', description: 'Your BaZi advisor that reads your schedule and tells you when to do what.', url: 'https://fatecal.com', siteName: 'FateCal', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'FateCal', description: 'Your BaZi advisor that reads your schedule.' },
  manifest: '/manifest.webmanifest',
  icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/apple-touch-icon.png' },
  appleWebApp: { capable: true, title: 'FateCal', statusBarStyle: 'default' },
};
export const viewport: Viewport = { themeColor: '#F6F4FD', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {process.env.NEXT_PUBLIC_FB_DOMAIN_VERIFICATION ? (
          <meta name="facebook-domain-verification" content={process.env.NEXT_PUBLIC_FB_DOMAIN_VERIFICATION} />
        ) : null}
        {/* Affiliate auto-redirects must never intercept the four trial entry pages or the localized reading/signup flow. Keep existing behavior elsewhere on the live website. */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){var p=location.pathname.replace(/\\/$/,'');var blocked=['/es','/pt','/es/chinese-zodiac-2027','/es/chinese-zodiac-2027/goat','/pt/chinese-zodiac-2027/dog','/pt/chinese-zodiac-2027/dragon'];if(blocked.indexOf(p)!==-1||!['fatecal.com','www.fatecal.com'].includes(location.hostname))return;var s=document.createElement('script');s.async=true;s.src='https://tp-em.com/NjAzNTUx.js?t=603551';s.setAttribute('data-cmp-ab','2');document.head.appendChild(s);})();` }} />
      </head>
      <body>
        {process.env.VERCEL_ENV !== 'preview' && <MetaPixel />}
        {children}
      </body>
    </html>
  );
}
