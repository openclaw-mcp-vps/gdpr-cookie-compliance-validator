import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GDPR Cookie Compliance Validator',
  description: 'Automatically validate GDPR cookie compliance for your website. Detect missing consent banners, tracking before consent, and invalid cookie policies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4f958dd1-a8d3-4fc0-a2df-a1ca82d0cf4b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
