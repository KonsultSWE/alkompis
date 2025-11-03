'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import FormattedDate from './FormattedDate'

interface NewsFeedCardProps {
  id: number
  slug: string
  title: string
  category: string
  image: string
  date: string
  views: number
  index?: number
  type?: string
  videoUrl?: string
}

export default function NewsFeedCard({
  id,
  slug,
  title,
  category,
  image,
  date,
  views,
  index = 0,
  type,
  videoUrl,
}: NewsFeedCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ 
        delay: index * 0.05,
        type: 'spring',
        stiffness: 100,
        damping: 15
      }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative bg-white dark:bg-[#202124] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
    >
      <Link href={`/article/${slug}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            quality={90}
          />
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
            initial={{ opacity: 0.5 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          {type === 'video' && videoUrl && (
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
            <motion.span 
              className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-bold bg-red-600 text-white rounded-full shadow-lg"
              whileHover={{ scale: 1.1 }}
            >
              {category}
            </motion.span>
          </div>
          <motion.div
            className="absolute bottom-2 sm:bottom-3 md:bottom-4 left-2 sm:left-3 md:left-4 right-2 sm:right-3 md:right-4"
            initial={{ y: 20, opacity: 0 }}
            whileHover={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-2 text-white text-xs mb-2">
              <span>👁️ {views.toLocaleString()}</span>
              <span>•</span>
              <FormattedDate date={date} format="short" />
            </div>
          </motion.div>
        </div>
        <div className="p-2 sm:p-3 md:p-4 bg-white dark:bg-[#202124]">
          <motion.h3 
            className="text-sm sm:text-base md:text-lg font-bold text-gray-900 dark:text-white mb-1.5 sm:mb-2 md:mb-3 line-clamp-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors duration-300 leading-tight"
            whileHover={{ x: -5 }}
          >
            {title}
          </motion.h3>
          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-xs text-gray-600 dark:text-gray-400">
            <span className="flex items-center gap-2">
              <FormattedDate date={date} format="short" />
              <span className="hidden sm:inline">•</span>
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {views.toLocaleString()}
              </span>
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}

