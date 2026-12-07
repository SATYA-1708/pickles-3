import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Indiebrine — The Essence of India, One Jar at a Time',
  description:
    'Handcrafted premium Indian pickles made from traditional family recipes, natural ingredients and authentic flavours. Sun-cured, small-batch, no artificial preservatives. Delivered across India.',
  generator: 'v0.app',
  keywords: [
    'Indian pickle',
    'artisanal pickle',
    'mango pickle',
    'premium achar',
    'handmade pickle',
    'Indiebrine',
  ],
  openGraph: {
    title: 'Indiebrine — The Essence of India, One Jar at a Time',
    description:
      'Handcrafted premium Indian pickles made from traditional family recipes.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0b1220',
  colorScheme: 'light',
}

import { CartProvider } from '@/lib/cart-context'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} bg-background`}>
      <body className="antialiased">
        <CartProvider>
          {children}
        </CartProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
