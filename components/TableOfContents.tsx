'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Heading {
  id: string
  text: string
  level: number
}

interface TableOfContentsProps {
  content: string
}

export default function TableOfContents({ content }: TableOfContentsProps) {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    // Wait for DOM to be ready
    const timer = setTimeout(() => {
      // Extract headings from content (h2, h3)
      const headingRegex = /<h([2-3])[^>]*>(.*?)<\/h[2-3]>/g
      const matches = Array.from(content.matchAll(headingRegex))
      
      const extractedHeadings: Heading[] = matches.map((match, index) => {
        const level = parseInt(match[1])
        const text = match[2].replace(/<[^>]*>/g, '').trim()
        const id = `heading-${index}`
        return { id, text, level }
      })

      setHeadings(extractedHeadings)

      // Add IDs to headings in the DOM
      const articleContent = document.querySelector('article .prose, article [class*="prose"]')
      if (articleContent) {
        const headingElements = articleContent.querySelectorAll('h2, h3')
        headingElements.forEach((el, index) => {
          const id = `heading-${index}`
          el.id = id
        })
      }
    }, 100)

    // Update active heading on scroll
    const handleScroll = () => {
      const headingElements = document.querySelectorAll('h2[id], h3[id]')
      let current = ''
      
      headingElements.forEach((heading) => {
        const rect = heading.getBoundingClientRect()
        if (rect.top <= 100) {
          current = heading.id
        }
      })
      
      setActiveId(current)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [content])

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offset = 100
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }

  if (headings.length === 0) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="sticky top-24 bg-white dark:bg-[#202124] rounded-lg shadow-md p-4 mb-6 border border-gray-200 dark:border-[#3c4043]"
    >
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
        محتويات المقال
      </h3>
      <nav className="space-y-2">
        {headings.map((heading) => (
          <button
            key={heading.id}
            onClick={() => scrollToHeading(heading.id)}
            className={`block w-full text-right transition-colors rounded px-3 py-2 ${
              activeId === heading.id
                ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-semibold'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-[#3c4043]'
            }`}
            style={{
              paddingRight: heading.level === 3 ? '1.5rem' : '0.75rem',
            }}
          >
            {heading.text}
          </button>
        ))}
      </nav>
    </motion.div>
  )
}

