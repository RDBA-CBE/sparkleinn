import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Sparkle Inn Hotel',
  description: 'Created with v0',
  generator: 'v0.app',
  icons: {
    icon: [
  {
    url: '/favicon.svg',
    type: 'image/svg+xml',
  },
],

    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={` antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
