import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Call Notification Agent',
  description: 'Automatic call notification system for incoming, outgoing, and missed calls',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
