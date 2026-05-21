import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Plume — Copywriting IA en français parfait',
  description: 'Générez des textes marketing professionnels en français grâce à l\'IA. Posts LinkedIn, emails, publicités, descriptions produits et bien plus.',
  keywords: ['copywriting ia', 'rédaction automatique', 'intelligence artificielle', 'marketing français', 'générateur de texte'],
  openGraph: {
    title: 'Plume — Copywriting IA en français parfait',
    description: 'Générez des textes marketing professionnels en français grâce à l\'IA.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900 antialiased">
        {children}
        <Toaster position="bottom-right" richColors closeButton />
      </body>
    </html>
  )
}
