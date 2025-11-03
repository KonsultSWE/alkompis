'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import FormattedDate from './FormattedDate'

interface NewsCardProps {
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

export default function NewsCard({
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
}: NewsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group bg-white dark:bg-[#202124] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 w-full h-full"
    >
      <Link href={`/article/${slug}`} className="block w-full h-full">
        <div className="relative w-full aspect-[4/3] overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          {type === 'video' && videoUrl && (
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
              {category}
            </span>
          </div>
        </div>
        <div className="p-2 sm:p-3">
          <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-dark-text mb-1.5 sm:mb-2 line-clamp-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors min-h-[2.5rem] sm:min-h-[3rem]">
            {title}
          </h3>
          <div className="flex items-center justify-between text-[10px] sm:text-xs text-gray-600 dark:text-dark-muted flex-wrap gap-1">
            <FormattedDate date={date} format="short" />
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              {views.toLocaleString()}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

