import type { ReactNode } from 'react'

// Temporary placeholder: replace with the real app layout from your local copy.
export const metadata = {
  title: 'Optic Reach',
  description: 'Optic Reach — digital marketing, creative production and social media management.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#0a0a0f', color: '#f4f4f8', fontFamily: 'system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
