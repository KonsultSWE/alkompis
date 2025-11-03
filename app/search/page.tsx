import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import NewsFeedLayout from '@/components/NewsFeedLayout'
import CategoryHeader from '@/components/CategoryHeader'
import articlesData from '@/data/articles.json'

interface SearchPageProps {
  searchParams: {
    q?: string
    keyword?: string
  }
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || searchParams.keyword || ''
  
  if (!query) {
    notFound()
  }

  // Filter articles by keyword in title, content, or keywords array
  const filteredArticles = articlesData.filter((article) => {
    const searchQuery = query.toLowerCase()
    const hasKeyword = (article as any).keywords?.some((kw: string) => 
      kw.toLowerCase() === searchQuery || kw.toLowerCase().includes(searchQuery)
    )
    const inTitle = article.title.toLowerCase().includes(searchQuery)
    const inContent = article.content.toLowerCase().includes(searchQuery)
    
    return hasKeyword || inTitle || inContent
  })

  // Sort by date (newest first)
  const sortedArticles = [...filteredArticles].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  if (sortedArticles.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 dark:bg-[#202124]">
        <Navbar />
        <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
          <div className="text-center py-16">
            <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-gray-900 dark:text-dark-text">
              لم يتم العثور على نتائج
            </h1>
            <p className="text-gray-600 dark:text-dark-muted mb-4">
              لا توجد مقالات تتطابق مع: <span className="font-semibold text-red-600 dark:text-red-400">{query}</span>
            </p>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-[#202124]">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Search Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-gray-900 dark:text-dark-text">
            نتائج البحث
          </h1>
          <p className="text-gray-600 dark:text-dark-muted">
            {sortedArticles.length} {sortedArticles.length === 1 ? 'نتيجة' : 'نتائج'} لـ: <span className="font-semibold text-red-600 dark:text-red-400">{query}</span>
          </p>
        </div>

        {/* News Feed Layout */}
        <NewsFeedLayout articles={sortedArticles} />
      </div>

      <Footer />
    </main>
  )
}

