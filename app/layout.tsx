import type { Metadata } from 'next'
import { Syne, Crimson_Pro } from 'next/font/google'
import './globals.css'
import { DemoModalProvider } from '@/components/DemoModal'
import { DemoBanner } from '@/components/DemoBanner'
import { Navigation } from '@/components/Navigation'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
  adjustFontFallback: false,
})

const crimson = Crimson_Pro({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-crimson',
  display: 'swap',
  adjustFontFallback: false,
})

export const metadata: Metadata = {
  title: 'The Mane Painters — Coiffeur Coloriste · Balayage de Star · Châtelet Paris 1er',
  description:
    'Les peintres de ta crinière. Balayage de star, coloration racée, coupe à sec, soin Tokio Inkarami. 3 Bd de Sébastopol, Châtelet, Paris 1er. 4,9★ · 321 avis.',
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={`${syne.variable} ${crimson.variable} font-serif bg-studio text-encre antialiased`}>
        <DemoModalProvider>
          <DemoBanner />
          <Navigation />
          {children}
        </DemoModalProvider>
      </body>
    </html>
  )
}
