import type { Metadata, Viewport } from 'next'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export const metadata: Metadata = {
  title: 'DeviceView – Responsive Design Simulator & Tester',
  description: 'Preview any website across multiple device sizes instantly. Test responsive designs on laptops, tablets, and phones side-by-side. Free online device simulator tool.',
  keywords: [
    'device simulator', 'responsive design tester', 'screen size preview',
    'mobile preview', 'tablet preview', 'laptop preview', 'website tester',
    'responsive checker', 'cross device testing', 'viewport simulator'
  ],
  authors: [{ name: 'DeviceView' }],
  creator: 'DeviceView',
  metadataBase: new URL('https://deviceview.app'),
  openGraph: {
    title: 'DeviceView – Responsive Design Simulator',
    description: 'Preview any website across multiple device sizes instantly.',
    url: 'https://deviceview.app',
    siteName: 'DeviceView',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DeviceView – Responsive Design Simulator',
    description: 'Preview any website on phones, tablets, and laptops side-by-side.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'DeviceView',
              description: 'Responsive design simulator for testing websites across device sizes',
              url: 'https://deviceview.app',
              applicationCategory: 'DeveloperApplication',
              operatingSystem: 'Web Browser',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
