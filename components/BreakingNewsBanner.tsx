'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import articlesData from '@/data/articles.json'

export default function BreakingNewsBanner() {
  const [isPaused, setIsPaused] = useState(false)

  // Get top 5 trending articles for ticker
  const breakingNews = [...articlesData]
    .sort((a, b) => b.views - a.views)
    .slice(0, 5)

  if (breakingNews.length === 0) return null

  // Create scrolling content with duplicates for seamless loop
  const tickerContent = [...breakingNews, ...breakingNews].map((news, index) => (
    <Link
      key={`${news.id}-${index}`}
      href={`/article/${news.slug}`}
      className="flex items-center gap-3 px-6 hover:text-red-200 transition-colors whitespace-nowrap"
    >
      <span className="text-red-300 text-xs">•</span>
      <span className="font-medium text-[11px] sm:text-xs md:text-sm">{news.title}</span>
    </Link>
  ))

  return (
    <div
      className="bg-gradient-to-r from-red-600 via-red-700 to-red-800 text-white py-1.5 md:py-2 overflow-hidden relative shadow-lg w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="flex items-center w-full min-w-0">
        {/* Breaking Badge - Fixed on right side (RTL) */}
        <div className="flex-shrink-0 px-2 sm:px-3 md:px-4 bg-red-800/50 border-l border-red-500/50 flex items-center gap-1 sm:gap-1.5 h-full z-10">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="text-sm sm:text-base md:text-lg"
          >
            🔴
          </motion.div>
          <span className="font-bold text-[9px] xs:text-[10px] sm:text-xs whitespace-nowrap">عاجل</span>
        </div>

        {/* Scrolling Ticker - Moves from right to left */}
        <div className="flex-1 overflow-hidden min-w-0">
          <motion.div
            className="flex"
            animate={{
              x: ['0%', '-50%'],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 60,
                ease: 'linear',
              },
            }}
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
          >
            {tickerContent}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

