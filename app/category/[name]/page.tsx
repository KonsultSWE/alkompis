import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import NewsFeedLayout from '@/components/NewsFeedLayout'
import CategoryHeader from '@/components/CategoryHeader'
import articlesData from '@/data/articles.json'
import { getCategoryName } from '@/lib/categoryMapping'

interface CategoryPageProps {
  params: {
    name: string
  }
  searchParams: {
    page?: string
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  // The URL parameter is now in English (e.g., "news", "tv")
  const englishSlug = decodeURIComponent(params.name)
  
  // Convert English slug to Arabic category name
  const categoryName = getCategoryName(englishSlug)
  
  // Sort articles by date (newest first)
  const sortedArticles = [...articlesData].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  // Filter articles by category (using Arabic name)
  const categoryArticles = sortedArticles.filter(
    article => article.category === categoryName
  )

  if (categoryArticles.length === 0) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-[#202124] w-full overflow-x-hidden">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 w-full">
        {/* Category Header with Animation */}
        <CategoryHeader categoryName={categoryName} articleCount={categoryArticles.length} />

        {/* News Feed Layout */}
        <NewsFeedLayout articles={categoryArticles} />
      </div>

      <Footer />
    </main>
  )
}
