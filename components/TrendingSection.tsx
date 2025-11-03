'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

interface Article {
  id: number
  slug: string
  title: string
  category: string
  image: string
  date: string
  views: number
}

interface TrendingSectionProps {
  articles: Article[]
}

export default function TrendingSection({ articles }: TrendingSectionProps) {
  return (
    <section className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-[#3c4043] dark:to-[#2a2a2a] rounded-lg md:rounded-xl p-4 sm:p-5 md:p-6">
      <div className="flex items-center gap-2 mb-4 sm:mb-5 md:mb-6">
        <span className="text-xl sm:text-2xl">🔥</span>
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-dark-text">الأكثر تداولاً</h2>
      </div>
      <div className="space-y-3 sm:space-y-4">
        {articles.map((article, index) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="group"
          >
            <Link href={`/article/${article.slug}`} className="flex gap-2 sm:gap-3 items-start">
              <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-xs sm:text-sm">
                {index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-dark-text line-clamp-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors mb-1">
                  {article.title}
                </h4>
                <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-dark-muted">
                  <span>{article.category}</span>
                  <span>•</span>
                  <span>👁️ {article.views.toLocaleString()}</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

