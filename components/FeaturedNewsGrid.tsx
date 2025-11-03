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

interface FeaturedNewsGridProps {
  articles: Article[]
}

export default function FeaturedNewsGrid({ articles }: FeaturedNewsGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-2 sm:gap-3 w-full">
      {articles.map((article, index) => (
        <motion.article
          key={article.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -5 }}
          className="group relative bg-white dark:bg-[#202124] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 w-full h-full"
        >
          <Link href={`/article/${article.slug}`} className="block w-full h-full">
            <div className="relative w-full aspect-[4/3] overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                quality={90}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              {article.type === 'video' && article.videoUrl && (
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1.1 }}
                    className="w-12 h-12 sm:w-14 sm:h-14 bg-red-600 rounded-full flex items-center justify-center shadow-lg"
                  >
                    <svg
                      className="w-6 h-6 sm:w-7 sm:h-7 text-white mr-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </motion.div>
                </div>
              )}
              <div className="absolute top-1.5 right-1.5">
                <span className="px-1.5 py-0.5 text-[10px] sm:text-xs font-semibold bg-red-600 text-white rounded">
                  {article.category}
                </span>
              </div>
            </div>
            <div className="p-2 sm:p-3">
              <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-dark-text mb-1.5 sm:mb-2 line-clamp-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors min-h-[2.5rem] sm:min-h-[3rem]">
                {article.title}
              </h3>
              <div className="flex items-center justify-between text-[10px] sm:text-xs text-gray-600 dark:text-dark-muted flex-wrap gap-1">
                <span>{article.author}</span>
                <FormattedDate date={article.date} format="short" />
              </div>
            </div>
          </Link>
        </motion.article>
      ))}
    </div>
  )
}

