'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import FormattedDate from './FormattedDate'

interface Article {
  id: number
  slug: string
  title: string
  image: string
  date: string
  views: number
  type?: string
  videoUrl?: string
}

interface CategoryListProps {
  articles: Article[]
  title?: string
}

export default function CategoryList({ articles, title }: CategoryListProps) {
  return (
    <section className={title ? "py-4 sm:py-6 md:py-8" : ""}>
      {title && (
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-5 md:mb-6 text-gray-900 dark:text-dark-text">
          {title}
        </h2>
      )}
      <div className="space-y-2">
        {articles.map((article, index) => (
          <Link href={`/article/${article.slug}`} key={article.id}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 10 }}
              className="group flex items-start gap-2 sm:gap-2.5 p-2 bg-white dark:bg-[#202124] rounded-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
            >
              <div className="flex-shrink-0 text-lg sm:text-xl font-bold text-red-600 dark:text-red-400 opacity-50 group-hover:opacity-100 transition-opacity pt-0.5">
                {index + 1}
              </div>
              <div className="relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="80px"
                  quality={90}
                />
                {article.type === 'video' && article.videoUrl && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-red-600 rounded-full flex items-center justify-center shadow-lg">
                      <svg
                        className="w-3 h-3 sm:w-4 sm:h-4 text-white mr-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-dark-text mb-1 leading-snug line-clamp-3 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                  {article.title}
                </h3>
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] sm:text-xs text-gray-600 dark:text-dark-muted">
                  <FormattedDate date={article.date} format="short" />
                  <span className="whitespace-nowrap">👁️ {article.views.toLocaleString()}</span>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  )
}

