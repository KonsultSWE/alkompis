'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import FormattedDate from './FormattedDate'

interface VideoCardProps {
  id: number
  slug: string
  title: string
  image: string
  date: string
  views: number
  index?: number
}

export default function VideoCard({
  id,
  slug,
  title,
  image,
  date,
  views,
  index = 0,
}: VideoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
      className="group relative bg-white dark:bg-[#202124] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer w-full h-full"
    >
      <Link href={`/article/${slug}`} className="block w-full h-full">
        <div className="relative w-full aspect-video overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            quality={90}
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg"
            >
              <svg
                className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white mr-1"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            </motion.div>
          </div>
          <div className="absolute bottom-1 sm:bottom-2 left-1 sm:left-2 bg-black/70 text-white px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-[10px] sm:text-xs">
            {(() => {
              // Use deterministic value based on ID to avoid hydration mismatch
              const minutes = ((id % 8) + 5) % 15 + 5 // 5-19 minutes
              const seconds = (id * 7) % 60
              return `${minutes}:${String(seconds).padStart(2, '0')}`
            })()}
          </div>
        </div>
        <div className="p-2 sm:p-3">
          <h4 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-dark-text line-clamp-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors min-h-[2.5rem] sm:min-h-[3rem]">
            {title}
          </h4>
          <div className="flex items-center justify-between mt-1 sm:mt-2 text-[10px] sm:text-xs text-gray-600 dark:text-dark-muted flex-wrap gap-1">
            <FormattedDate date={date} format="short" />
            <span className="whitespace-nowrap">👁️ {views.toLocaleString()}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

