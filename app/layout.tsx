import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Assignment Deadline Predictor — Predict Completion Times',
  description: 'Analyzes your past assignment data to predict realistic completion times. Stop missing deadlines. Built for college students.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fd53f7f8-9f13-4d62-ad98-0be79a88aa01"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
