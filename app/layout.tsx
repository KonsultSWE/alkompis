import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/ThemeProvider'
import ReadingProgress from '@/components/ReadingProgress'
import SkipLink from '@/components/SkipLink'
import ErrorBoundary from '@/components/ErrorBoundary'
import { generateHomeMetadata } from '@/lib/seo'
import '@/styles/globals.css'
import '@/styles/print.css'

export const metadata: Metadata = {
  ...generateHomeMetadata(),
  icons: {
    icon: '/logo.png',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
  },
  themeColor: '#E64A5B',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning className="scroll-smooth w-full overflow-x-hidden">
      <body className="bg-white dark:bg-[#202124] text-gray-900 dark:text-dark-text w-full overflow-x-hidden min-h-screen">
        <ThemeProvider>
          <ErrorBoundary>
            <SkipLink />
            <ReadingProgress />
            <div className="pt-[calc(3.5rem+2.5rem)] sm:pt-[calc(4rem+2.5rem)] md:pt-[calc(72px+2.75rem)] lg:pt-[calc(5rem+2.75rem)] w-full">
              {children}
            </div>
          </ErrorBoundary>
        </ThemeProvider>
      </body>
    </html>
  )
}

