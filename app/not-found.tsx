import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function NotFound() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 mt-16 text-center">
        <h1 className="text-6xl font-bold mb-4 text-gray-900 dark:text-dark-text">404</h1>
        <p className="text-xl text-gray-600 dark:text-dark-muted mb-8">
          الصفحة غير موجودة
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          العودة إلى الصفحة الرئيسية
        </Link>
      </div>
      <Footer />
    </main>
  )
}

