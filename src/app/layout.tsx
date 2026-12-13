import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Saurabh Yogi — Full-Stack & Backend Developer',
  description: 'Personal portfolio of Saurabh Yogi, a BCA student & Full-Stack Developer specializing in Node.js, Express.js, MongoDB, REST APIs, React.js, and backend system architecture.',
  keywords: [
    'Saurabh Yogi',
    'Full-Stack Developer',
    'Backend Developer',
    'Node.js Developer',
    'React Developer',
    'Express.js',
    'MongoDB',
    'REST API',
    'Software Engineer Portfolio',
    'BCA Student'
  ],
  authors: [{ name: 'Saurabh Yogi' }],
  openGraph: {
    title: 'Saurabh Yogi — Full-Stack & Backend Developer',
    description: 'I build scalable web applications, REST APIs, and backend systems.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body className={`${inter.variable} bg-[#080C14] text-slate-100 antialiased selection:bg-sky-500/30 selection:text-sky-200`}>
        {children}
      </body>
    </html>
  )
}
