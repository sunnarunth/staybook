import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Staybook – Digital Guest Handbook',
  description: 'Create a beautiful digital handbook for your guesthouse or short-term rental. Share via QR code. No app needed.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
