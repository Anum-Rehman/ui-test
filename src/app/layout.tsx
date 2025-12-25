import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navbar from '@/src/components/Navbar/Navbar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Elegant Fashion',
  description: 'Design your own fashion',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <div className="flex-grow">
                {children}
              </div>
            </div>
      </body>
    </html>
  )
} 