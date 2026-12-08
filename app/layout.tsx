import './globals.css';
import type { Metadata } from 'next';
import { Yuji_Syuku, Zen_Old_Mincho, Noto_Sans_JP, Cormorant_Garamond } from 'next/font/google';
import { site, mapUrl } from '@/lib/site';
import { MobileCtaBar } from '@/components/layout/MobileCtaBar';
import { DemoBadge } from '@/components/layout/DemoBadge';

const yuji = Yuji_Syuku({ weight: '400', subsets: ['latin'], variable: '--font-yuji', display: 'swap', preload: false });
const zen = Zen_Old_Mincho({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-zen', display: 'swap', preload: false });
const noto = Noto_Sans_JP({ weight: ['400', '500'], subsets: ['latin'], variable: '--font-noto', display: 'swap', preload: false });
const cormorant = Cormorant_Garamond({ weight: ['400', '500'], subsets: ['latin'], variable: '--font-cormorant', display: 'swap' });

const title = `${site.name}｜${site.area}の備長炭焼鳥・おまかせ串コース`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s｜${site.name} ${site.area}` },
  description: site.description,
  keywords: ['川越 焼鳥', '川越 焼き鳥', '本川越 焼鳥', '川越 ディナー', '川越 デート', '川越 接待', '備長炭', 'おまかせ コース', site.name],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: site.url,
    siteName: `${site.name} ${site.area}`,
    title,
    description: site.description,
    images: [{ url: '/images/og.jpg', width: 1200, height: 630, alt: `${site.name}の串焼き` }],
  },
  twitter: { card: 'summary_large_image', title, description: site.description, images: ['/images/og.jpg'] },
  // デモ中は検索エンジンに登録させない
  robots: site.isDemo ? { index: false, follow: false } : { index: true, follow: true },
  formatDetection: { telephone: true, address: false, email: false },
  themeColor: '#0a0a0a',
  viewport: { width: 'device-width', initialScale: 1, viewportFit: 'cover' },
};


// Googleに「飲食店」として正しく認識させる構造化データ（検索結果・マップでの表示に効く）
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: site.name,
  alternateName: [site.nameKana, site.nameEn],
  description: site.description,
  url: site.url,
  image: [`${site.url}/images/og.jpg`, `${site.url}/images/mise5.jpg`, `${site.url}/images/osusume.jpg`],
  servesCuisine: ['焼き鳥', 'Yakitori', '和食'],
  priceRange: site.priceRange,
  ...(site.tel ? { telephone: site.tel } : {}),
  address: {
    '@type': 'PostalAddress',
    postalCode: site.postalCode,
    addressRegion: site.region,
    addressLocality: site.locality,
    streetAddress: site.street,
    addressCountry: 'JP',
  },
  hasMap: mapUrl,
  openingHoursSpecification: site.openingHours.map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.days,
    opens: h.opens,
    closes: h.closes,
  })),
  acceptsReservations: true,
  hasMenu: `${site.url}/menu`,
  ...(site.instagram ? { sameAs: [site.instagram] } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${yuji.variable} ${zen.variable} ${noto.variable} ${cormorant.variable}`}>
      <body className="bg-onyx text-warmwhite font-sans antialiased">
        {!site.isDemo && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        )}
        {children}
        <MobileCtaBar />
        {site.isDemo && <DemoBadge />}
      </body>
    </html>
  );
}
