import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/components/AuthProvider'
import Navigation from '@/components/Navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Komsan AI Workflow Marketplace',
  description: 'Purchase and use powerful AI workflows powered by n8n',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <Navigation />
          <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  )
}
