import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'ServStacks Technologies - Enterprise IT Infrastructure Solutions & Services',
  description: 'Leading provider of enterprise IT infrastructure, networking, security systems, servers, data storage, and technical support. Trusted by Fortune 500 companies. 24/7 support, 99.9% uptime SLA.',
  keywords: 'IT infrastructure, enterprise networking, security systems, server solutions, data storage, network infrastructure, IT support, CCTV systems, WiFi solutions, data center, cloud infrastructure',
  authors: [{ name: 'ServStacks Technologies' }],
  openGraph: {
    title: 'ServStacks Technologies - Powering the Future of IT Infrastructure',
    description: 'Enterprise networking, servers, security systems, and IT infrastructure solutions for modern businesses.',
    type: 'website',
    locale: 'en_US',
    siteName: 'ServStacks Technologies',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ServStacks Technologies - Enterprise IT Infrastructure',
    description: 'Leading provider of enterprise IT infrastructure solutions',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
