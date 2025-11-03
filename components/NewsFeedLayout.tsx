'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import NewsCard from './NewsCard'

interface Article {
  id: number
  slug: string
  title: string
  category: string
  image: string
  date: string
  views: number
  type?: string
  videoUrl?: string
}

interface NewsFeedLayoutProps {
  articles: Article[]
}

export default function NewsFeedLayout({ articles }: NewsFeedLayoutProps) {
  const [visibleCount, setVisibleCount] = useState(12)
  const [isLoading, setIsLoading] = useState(false)

  const visibleArticles = articles.slice(0, visibleCount)

  const loadMore = () => {
    setIsLoading(true)
    setTimeout(() => {
      setVisibleCount(prev => Math.min(prev + 12, articles.length))
      setIsLoading(false)
    }, 500)
  }

  return (
    <div className="space-y-4 sm:space-y-5 md:space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
        {visibleArticles.map((article, index) => (
          <NewsCard
            key={article.id}
            id={article.id}
            slug={article.slug}
            title={article.title}
            category={article.category}
            image={article.image}
            date={article.date}
            views={article.views}
            index={index}
            type={article.type}
            videoUrl={article.videoUrl}
          />
        ))}
      </div>

      {visibleCount < articles.length && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center pt-4 sm:pt-6 md:pt-8"
        >
          <motion.button
            onClick={loadMore}
            disabled={isLoading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-red-600 hover:bg-red-700 text-white text-sm sm:text-base font-bold rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'جاري التحميل...' : 'تحميل المزيد'}
          </motion.button>
        </motion.div>
      )}
    </div>
  )
}

