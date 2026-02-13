import type { Metadata } from 'next'
import { Inter, Space_Mono } from 'next/font/google'
import { Providers } from '@/providers'
import { IntroOverlay } from '@/components/layout'
import './globals.css'

// Font configurations
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-mono',
})

// Metadata
export const metadata: Metadata = {
  title: 'TechBridge LLC | Senior Engineering for Founders Who Ship',
  description:
    'TechBridge LLC is the senior engineering partner for startup founders and CTOs—architecting and building production-ready web, AI, and data systems that scale.',
  keywords: [
    'software engineering',
    'web development',
    'AI systems',
    'startup engineering',
    'full-stack development',
    'technical consulting',
  ],
  authors: [{ name: 'TechBridge LLC' }],
  openGraph: {
    title: 'TechBridge LLC | Senior Engineering for Founders Who Ship',
    description:
      'TechBridge architects and builds production-ready web platforms, AI systems, and data infrastructure—for startups that need to move fast without breaking things.',
    url: 'https://techbridge.dev',
    siteName: 'TechBridge LLC',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TechBridge LLC | Senior Engineering for Founders Who Ship',
    description:
      'TechBridge architects and builds production-ready web platforms, AI systems, and data infrastructure—for startups that need to move fast without breaking things.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceMono.variable}`}>
      <body className="font-sans">
        {/* Skip to main content link for accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <IntroOverlay />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
