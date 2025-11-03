'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import FormattedDate from './FormattedDate'

interface Article {
  id: number
  slug: string
  title: string
  category: string
  image: string
  date: string
  views: number
  author: string
  type?: string
  videoUrl?: string
}

interface LatestNewsSectionProps {
  articles: Article[]
  title?: string
  showDate?: boolean
}

export default function LatestNewsSection({ articles, title = 'آخر الأخبار', showDate = true }: LatestNewsSectionProps) {
  return (
    <section>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-dark-text">{title}</h2>
        <Link href="/category/news" className="text-red-600 dark:text-red-400 hover:underline text-xs font-medium">
          عرض الكل →
        </Link>
      </div>
      <div className="space-y-2">
        {articles.map((article, index) => (
          <Link href={`/article/${article.slug}`} key={article.id}>
            <motion.article
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ x: 2 }}
              className="group flex gap-2.5 p-2 bg-white dark:bg-[#202124] rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 cursor-pointer"
            >
              <div className="relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-200"
                  sizes="80px"
                />
                {article.type === 'video' && article.videoUrl && (
                  <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                    <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center shadow-md">
                      <svg
                        className="w-3 h-3 text-white mr-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-red-600 text-white rounded">
                      {article.category}
                    </span>
                    {showDate && (
                      <span className="text-[10px] text-gray-500 dark:text-gray-400">
                        <FormattedDate date={article.date} format="short" />
                      </span>
                    )}
                  </div>
                  <h3 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-dark-text leading-snug group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors line-clamp-3">
                    {article.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 mt-1 text-[10px] text-gray-500 dark:text-gray-400">
                  <span className="truncate">{article.author}</span>
                  <span>•</span>
                  <span className="whitespace-nowrap">👁️ {article.views.toLocaleString()}</span>
                </div>
              </div>
            </motion.article>
          </Link>
        ))}
      </div>
    </section>
  )
}

