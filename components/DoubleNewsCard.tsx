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
  type?: string
  videoUrl?: string
}

interface DoubleNewsCardProps {
  articles: Article[]
  sharedTitle?: string
  index?: number
}

export default function DoubleNewsCard({ articles, sharedTitle, index = 0 }: DoubleNewsCardProps) {
  const [article1, article2] = articles.slice(0, 2)
  
  if (!article1 || !article2) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ 
        delay: index * 0.05,
        type: 'spring',
        stiffness: 100,
        damping: 15
      }}
      className="group"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
        <motion.div
          whileHover={{ scale: 1.03, y: -5 }}
          className="group/card relative bg-white dark:bg-[#202124] rounded-lg md:rounded-xl overflow-hidden shadow-lg cursor-pointer"
        >
          <Link href={`/article/${article1.slug}`}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={article1.image}
                alt={article1.title}
                fill
                className="object-cover group-hover/card:scale-110 transition-transform duration-700"
                sizes="(max-width: 640px) 50vw, 50vw"
                quality={90}
              />
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                initial={{ opacity: 0.6 }}
                whileHover={{ opacity: 1 }}
              />
              {article1.type === 'video' && article1.videoUrl && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-red-600 rounded-full flex items-center justify-center shadow-2xl"
                  >
                    <svg
                      className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white mr-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </motion.div>
                </div>
              )}
              <div className="absolute top-1.5 sm:top-2 md:top-3 right-1.5 sm:right-2 md:right-3">
                <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-bold bg-red-600 text-white rounded-full shadow-lg">
                  {article1.category}
                </span>
              </div>
            </div>
            <div className="p-2 sm:p-3 bg-white dark:bg-[#202124]">
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 dark:text-white mb-1.5 sm:mb-2 line-clamp-2 group-hover/card:text-red-600 dark:group-hover/card:text-red-400 transition-colors">
                {article1.title}
              </h3>
              <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs text-gray-600 dark:text-gray-400">
                <FormattedDate date={article1.date} format="short" />
                <span className="hidden sm:inline">•</span>
                <span className="flex items-center gap-1 whitespace-nowrap">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {article1.views.toLocaleString()}
                </span>
              </div>
            </div>
          </Link>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.03, y: -5 }}
          className="group/card relative bg-white dark:bg-[#202124] rounded-lg md:rounded-xl overflow-hidden shadow-lg cursor-pointer"
        >
          <Link href={`/article/${article2.slug}`}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={article2.image}
                alt={article2.title}
                fill
                className="object-cover group-hover/card:scale-110 transition-transform duration-700"
                sizes="(max-width: 640px) 50vw, 50vw"
                quality={90}
              />
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                initial={{ opacity: 0.6 }}
                whileHover={{ opacity: 1 }}
              />
              {article2.type === 'video' && article2.videoUrl && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-red-600 rounded-full flex items-center justify-center shadow-2xl"
                  >
                    <svg
                      className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white mr-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </motion.div>
                </div>
              )}
              <div className="absolute top-1.5 sm:top-2 md:top-3 right-1.5 sm:right-2 md:right-3">
                <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-bold bg-red-600 text-white rounded-full shadow-lg">
                  {article2.category}
                </span>
              </div>
            </div>
            <div className="p-2 sm:p-3 bg-white dark:bg-[#202124]">
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 dark:text-white mb-1.5 sm:mb-2 line-clamp-2 group-hover/card:text-red-600 dark:group-hover/card:text-red-400 transition-colors">
                {article2.title}
              </h3>
              <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs text-gray-600 dark:text-gray-400">
                <FormattedDate date={article2.date} format="short" />
                <span className="hidden sm:inline">•</span>
                <span className="flex items-center gap-1 whitespace-nowrap">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {article2.views.toLocaleString()}
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  )
}

