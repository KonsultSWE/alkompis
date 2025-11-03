import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import sponsoredArticles from '@/data/sponsored-articles.json'

interface SponsoredArticlePageProps {
  params: {
    slug: string
  }
}

export default function SponsoredArticlePage({ params }: SponsoredArticlePageProps) {
  const article = sponsoredArticles.find(a => a.slug === params.slug)

  if (!article) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-[#202124]">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 mt-16">
        {/* Sponsored Badge */}
        <div className="mb-6 flex items-center justify-center">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-xs sm:text-sm font-bold shadow-lg">
            إعلان مدفوع
          </div>
        </div>

        {/* Article Header */}
        <header className="mb-8 sm:mb-12 text-center">
          <div className="text-6xl sm:text-7xl md:text-8xl mb-4">
            {article.logo}
          </div>
          <div className="text-xs sm:text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wider">
            {article.brand}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 leading-tight">
            {article.title}
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {article.description}
          </p>
        </header>

        {/* Article Image */}
        <div className="relative aspect-[16/9] rounded-lg md:rounded-xl overflow-hidden shadow-xl md:shadow-2xl mb-8 sm:mb-12 bg-gray-200 dark:bg-gray-800">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover"
            quality={90}
            sizes="100vw"
          />
        </div>

        {/* Article Content */}
        <article className="prose prose-lg dark:prose-invert max-w-none mb-8 sm:mb-12">
          <div className="bg-white dark:bg-[#202124] p-6 sm:p-8 md:p-10 rounded-lg shadow-md">
            <div className="text-gray-700 dark:text-gray-300 leading-relaxed text-base sm:text-lg md:text-xl space-y-6 whitespace-pre-line">
              {article.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  const text = paragraph.replace(/\*\*/g, '')
                  return (
                    <h3 key={index} className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-3">
                      {text}
                    </h3>
                  )
                }
                if (paragraph.startsWith('- ')) {
                  const items = paragraph.split('\n').filter(item => item.startsWith('- '))
                  return (
                    <ul key={index} className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                      {items.map((item, i) => (
                        <li key={i}>{item.replace('- ', '')}</li>
                      ))}
                    </ul>
                  )
                }
                return (
                  <p key={index} className="mb-4">
                    {paragraph.replace(/\*\*/g, '')}
                  </p>
                )
              })}
            </div>
          </div>
        </article>

        {/* CTA Section */}
        <div className={`bg-gradient-to-br ${article.bgColor} rounded-lg md:rounded-xl p-8 sm:p-10 md:p-12 text-center shadow-xl mb-8 sm:mb-12 relative overflow-hidden`}>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/20 dark:bg-white/10 rounded-full blur-2xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/20 dark:bg-white/10 rounded-full blur-xl -ml-16 -mb-16"></div>
          
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
              {article.title}
            </h2>
            <p className="text-lg sm:text-xl text-gray-800 dark:text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto">
              {article.description}
            </p>
            <Link
              href={article.ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white/80 dark:bg-white/20 backdrop-blur-sm border-2 border-gray-900/30 dark:border-white/30 rounded-lg px-8 py-4 hover:bg-white dark:hover:bg-white/30 transition-all duration-300"
            >
              <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                {article.cta} →
              </span>
            </Link>
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>العودة إلى الصفحة الرئيسية</span>
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  )
}

