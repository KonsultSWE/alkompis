'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { motion } from 'framer-motion'
import SearchModal from './SearchModal'
import BreakingNewsBanner from './BreakingNewsBanner'

const navItems = [
  { name: 'الرئيسية', href: '/' },
  { name: 'الأخبار', href: '/category/news' },
  { name: 'الرأي', href: '/category/opinion' },
  { name: 'التلفزيون', href: '/category/tv' },
  { name: 'بودكاست', href: '/category/podcast' },
  { name: 'إكسترا', href: '/category/extra' },
  { name: 'المجتمع', href: '/category/society' },
]

export default function Navbar() {
  const { theme, setTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [showBanner, setShowBanner] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrolled(currentScrollY > 20)
      
      // Show banner only when near the top (within 100px), hide when scrolling down past 50px
      if (currentScrollY <= 100) {
        // Near the top - always show
        setShowBanner(true)
      } else if (currentScrollY > lastScrollY && currentScrollY > 50) {
        // Scrolling down and past 50px - hide
        setShowBanner(false)
      }
      // When scrolling up but still far from top, keep it hidden
      
      setLastScrollY(currentScrollY)
    }
    window.addEventListener('scroll', handleScroll)
    
    // Keyboard shortcut for search (Ctrl+K or Cmd+K)
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  if (!mounted) return null

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 bg-white dark:bg-[#202124] border-b border-gray-200 dark:border-[#3c4043] transition-all duration-300 w-full ${
          scrolled ? 'shadow-lg' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-[72px] lg:h-20 min-h-[56px] max-h-[80px]">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 z-10">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="h-8 sm:h-6 md:h-7 lg:h-8 w-auto flex items-center max-w-[180px] sm:max-w-[130px] md:max-w-[150px] lg:max-w-none"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 515.78 74.75"
                className="h-full w-auto"
              >
                <path 
                  d="M293.7.28a24.22 24.22 0 0 0-3.2-.22 24.51 24.51 0 0 0-21.79 35.73Z" 
                  transform="translate(-.11 -.06)" 
                  fill="#e94858"
                />
                <path 
                  d="M281.73 33.66a10.71 10.71 0 0 0-8.23 3.82c-1.36 1.61-4.08 5.54-8 1.67L225.44.29v.47c-.76 16.51 4.45 28.62 16.17 38.27 5.41 4.45 10.79 9.61 10.79 15.54A11.27 11.27 0 0 1 241 65.82h-2.2c-2.1 0-2.36 2.7 0 2.78h1.54a49.47 49.47 0 0 0 42.87-24.76c2.78-4.41 4.67-5.34 7.52-5.38a10.75 10.75 0 0 0-9-4.8ZM9.41 63.82c-3.16 0-5.49-.78-7-2.32a8.21 8.21 0 0 1-2.28-6 7.31 7.31 0 0 1 2.71-6.11 11.15 11.15 0 0 1 7.06-2.12h5a4.28 4.28 0 0 0-1.14-3.06 4.09 4.09 0 0 0-3-1.08 16.79 16.79 0 0 0-3.93.5A17.76 17.76 0 0 0 3.3 44.8l-1.86-5.74A13.53 13.53 0 0 1 6 37.38a24.07 24.07 0 0 1 4.7-.66 12.15 12.15 0 0 1 7.9 2.68 8.45 8.45 0 0 1 3.29 6.83v17h-3.56L16.63 61a16.25 16.25 0 0 1-3.37 2 9.68 9.68 0 0 1-3.85.82ZM6 55.47a2.73 2.73 0 0 0 .9 2 3.3 3.3 0 0 0 2.39.87 7.3 7.3 0 0 0 2.9-.63A9.65 9.65 0 0 0 15 55.79v-3.93H9.78A3.49 3.49 0 0 0 7 53a3.64 3.64 0 0 0-1 2.47ZM35.49 25.67v37.51h-6.85V26.25ZM49.62 25.67v21.14l11.05-10.14 3.88 4.89-7.22 6.32 9.45 15.3h-7.91l-6.48-10.89-2.77 2.44v8.45h-6.85V26.25ZM82.3 63.82q-6.12-.06-9.54-3.72t-3.43-9.89q0-6.15 3.59-9.82t9.8-3.67q6.44 0 10 3.8a14 14 0 0 1 3.54 10q0 6.17-3.83 9.72T82.3 63.82Zm6.8-13.34a9.21 9.21 0 0 0-1.62-5.76 5.48 5.48 0 0 0-4.6-2.1 6.1 6.1 0 0 0-4.73 1.86q-1.7 1.86-1.7 5.68A9.66 9.66 0 0 0 77.91 56a5.24 5.24 0 0 0 4.49 2 6.69 6.69 0 0 0 4.84-1.78c1.24-1.22 1.86-3.15 1.86-5.74ZM123.9 40.44a11.25 11.25 0 0 1 4.38-2.95 13.37 13.37 0 0 1 4.91-1.09q5.26 0 7.47 3.08a12.64 12.64 0 0 1 2.2 7.55v16.15h-7V47.35a5.44 5.44 0 0 0-1.17-3.75 4.31 4.31 0 0 0-3.4-1.3 7.09 7.09 0 0 0-3.13.8 17.72 17.72 0 0 0-3 1.8c0 .36.07.71.11 1.06a9.58 9.58 0 0 1 0 1.07v16.15h-7V47.35a5.44 5.44 0 0 0-1.17-3.75 4.23 4.23 0 0 0-3.34-1.3 6.82 6.82 0 0 0-2.68.56 13.42 13.42 0 0 0-2.58 1.4v18.92h-6.91V37.41h3.61l1.71 2.34a12.16 12.16 0 0 1 4.22-2.47 13.29 13.29 0 0 1 4.43-.88 10.51 10.51 0 0 1 5.05 1.09 8.05 8.05 0 0 1 3.29 2.95ZM149.56 37.41h3.5l1.49 1.91a14.51 14.51 0 0 1 4.09-2.12 13.11 13.11 0 0 1 4.14-.8q5.68 0 8.72 3.93a15.54 15.54 0 0 1 3 9.78 15.26 15.26 0 0 1-3.11 9.77 10.37 10.37 0 0 1-8.64 3.94 11.67 11.67 0 0 1-3.1-.48 15.06 15.06 0 0 1-3.24-1.34v12.28l-6.85.53ZM161 57.92q3.56 0 5-2.58a10.62 10.62 0 0 0 1.44-5.23 11.33 11.33 0 0 0-1.28-5.42q-1.27-2.38-5.15-2.39a7.11 7.11 0 0 0-2.31.4 9.61 9.61 0 0 0-2.26 1.09v12.64a12.62 12.62 0 0 0 2.26 1.06 6.67 6.67 0 0 0 2.3.43ZM183.5 26a3.85 3.85 0 0 1 2.79 1.11 3.9 3.9 0 0 1 0 5.53 3.85 3.85 0 0 1-2.79 1.11 3.71 3.71 0 0 1-2.71-1.11 4 4 0 0 1 0-5.53A3.71 3.71 0 0 1 183.5 26Zm3.5 11.41v25.77h-6.91V37.41ZM208.79 44.37a23.92 23.92 0 0 0-3.45-1.3 12.47 12.47 0 0 0-3.4-.45 3.59 3.59 0 0 0-2.05.5 1.65 1.65 0 0 0-.71 1.41c0 .42.29.83.87 1.22A13.49 13.49 0 0 0 202.9 47a22.56 22.56 0 0 1 6 3.26 6.55 6.55 0 0 1 2.76 5.45 7.08 7.08 0 0 1-2.74 5.95q-2.73 2.13-8 2.13a20.67 20.67 0 0 1-4.38-.64 11.91 11.91 0 0 1-4.55-2l2.08-5a21.45 21.45 0 0 0 3.58 1.31 12.64 12.64 0 0 0 3.16.45 6.44 6.44 0 0 0 2.92-.53 1.57 1.57 0 0 0 1-1.39 2.46 2.46 0 0 0-1-1.91 9.57 9.57 0 0 0-3.18-1.54 22.59 22.59 0 0 1-5.82-2.89 5.89 5.89 0 0 1-2.73-5.07 6.91 6.91 0 0 1 2.71-5.76 11.69 11.69 0 0 1 7.34-2.1 17.32 17.32 0 0 1 4.24.69 14.76 14.76 0 0 1 4.57 2ZM321.64 68.79a15.25 15.25 0 0 1-8.06-1.94 11.85 11.85 0 0 1-4.71-5.32 18.18 18.18 0 0 1-1.54-7.61 33.12 33.12 0 0 1 2.61-12.27l4.31 1.35a22.82 22.82 0 0 0-1.89 8.34 8.32 8.32 0 0 0 2.36 6.23q2.36 2.3 7.38 2.3a22.29 22.29 0 0 0 4.26-.41 11.86 11.86 0 0 0 3.58-1.27 4.68 4.68 0 0 0 1.75-1.78 7 7 0 0 0 .43-3.78c-.07-.91-.19-1.92-.36-3s-.34-2.4-.53-3.8l-1.54-10.63 5.82-.39 1.14 9a7 7 0 0 0 .57 2.32 2 2 0 0 0 1.46 1 17.63 17.63 0 0 0 3.43.23 9.7 9.7 0 0 0 3.49-.44c.67-.3 1-1.08 1-2.34l.07-9.2H352l.11 9.13q0 2.07 1.14 2.46a12.37 12.37 0 0 0 3.67.39 18.77 18.77 0 0 0 3.85-.25 1.17 1.17 0 0 0 1-1.25 4.14 4.14 0 0 0-.07-.73c-.05-.27-.11-.57-.18-.91l-2.1-9.48 5.21-1.07 2.49 10.66a4.46 4.46 0 0 0 .91 2.2 3 3 0 0 0 1.87.44h1.39v8.38a15.6 15.6 0 0 1-4.08-.46 7.78 7.78 0 0 1-3.21-1.97l1.53.07a8.57 8.57 0 0 1-3.83 2.07 18.7 18.7 0 0 1-9.19.13 10.23 10.23 0 0 1-3.63-1.77h1.53a9 9 0 0 1-3.53 1.84 19 19 0 0 1-4.92.55 15.79 15.79 0 0 1-3.21-.34 9.55 9.55 0 0 1-2.18-.73l.79-.89a17.5 17.5 0 0 1-2.28 8 13.61 13.61 0 0 1-5.46 5.15 16.89 16.89 0 0 1-7.98 1.79Zm49.67-13.48v-8.38a2.27 2.27 0 0 1 2.05 1 6.36 6.36 0 0 1 .63 3.33 5.6 5.6 0 0 1-.68 3.14 2.29 2.29 0 0 1-2 .91Z" 
                  transform="translate(-.11 -.06)"
                  className="dark:fill-white fill-gray-900"
                />
                <path 
                  d="M371.31 55.31a2.28 2.28 0 0 1-2-1 5.6 5.6 0 0 1-.68-3.14 6.48 6.48 0 0 1 .62-3.33 2.28 2.28 0 0 1 2.05-1Zm0 0v-8.38h9.85c.8 0 1.27-.17 1.41-.5a5.48 5.48 0 0 0-.17-2.32l-1.88-9.7 5.38-.32c.67 2.31 1.31 4.85 1.94 7.63a35.71 35.71 0 0 1 1 7.85l-2-2.64h5.07v8.38H391a16.18 16.18 0 0 1-4-.48 10 10 0 0 1-2.85-1.09h4.07a13.93 13.93 0 0 1-5 1.27c-2.1.2-4.88.3-8.32.3ZM381.62 71l-6.53-4.85 4-5.13 6.49 4.85Zm10.24-15.69v-8.38a2.28 2.28 0 0 1 2.05 1 6.48 6.48 0 0 1 .62 3.33 5.52 5.52 0 0 1-.68 3.14 2.27 2.27 0 0 1-1.99.91Z" 
                  transform="translate(-.11 -.06)"
                  className="dark:fill-white fill-gray-900"
                />
                <path 
                  d="M391.86 55.31a2.29 2.29 0 0 1-2-1 5.6 5.6 0 0 1-.68-3.14 6.36 6.36 0 0 1 .63-3.33 2.26 2.26 0 0 1 2.05-1Zm25.74.61a18.36 18.36 0 0 1-4.2-.57 27.14 27.14 0 0 1-5.62-2.11 17.86 17.86 0 0 1-4.87-3.46l2.46-7.13a15.48 15.48 0 0 0 3.64 2.5 29.15 29.15 0 0 0 4.58 1.85 13.51 13.51 0 0 0 3.73.71 2.23 2.23 0 0 0 1.53-.41 1.41 1.41 0 0 0 .43-1.09 4.75 4.75 0 0 0-.36-1.57 10.59 10.59 0 0 0-1.65-2.88 10 10 0 0 0-2.68-2.38 6.47 6.47 0 0 0-3.44-.94 4.38 4.38 0 0 0-3.5 1.46 10.68 10.68 0 0 0-2 3.67l-2.14 6a7.73 7.73 0 0 1-3.6 4.56 13.76 13.76 0 0 1-6.17 1.18h-1.92v-8.38h1.07a16.4 16.4 0 0 0 4.38-.46 4.68 4.68 0 0 0 2.53-1.7 13.32 13.32 0 0 0 1.75-3.44 30.52 30.52 0 0 1 3.89-7.7 7.34 7.34 0 0 1 6.31-3 9.15 9.15 0 0 1 5.55 1.71 13.5 13.5 0 0 1 3.81 4.33 21.91 21.91 0 0 1 2.2 5.48 21.51 21.51 0 0 1 .71 5.09 16 16 0 0 1-.62 4.32 6.65 6.65 0 0 1-2.12 3.44 4 4 0 0 1-1.59.71 9.06 9.06 0 0 1-2.09.21ZM433.47 73l-2.63-7.74a73.44 73.44 0 0 0 9-3 31.25 31.25 0 0 0 6-3.27 7.92 7.92 0 0 0 3.46-4.49l1.5.82h-8.31c-2.85 0-5-.53-6.49-1.6a8 8 0 0 1-3-3.91 13.27 13.27 0 0 1-.79-4.33 13.41 13.41 0 0 1 1.48-6.26 12.92 12.92 0 0 1 3.85-4.6 8.43 8.43 0 0 1 5.05-1.73 9.11 9.11 0 0 1 4.86 1.28 11.44 11.44 0 0 1 3.55 3.45 18.94 18.94 0 0 1 2.28 4.89 26.82 26.82 0 0 1 1.09 5.56l-1.75-1.14H458v8.38h-5.67l1.78-1.07a19.74 19.74 0 0 1-1.39 4.89 18.64 18.64 0 0 1-2.67 4.38 23.84 23.84 0 0 1-6.54 5.49 42.32 42.32 0 0 1-10.04 4Zm15.87-24.93a13.49 13.49 0 0 0-1-3.18 10 10 0 0 0-1.69-2.53 7.5 7.5 0 0 0-2.28-1.66 6.75 6.75 0 0 0-2.82-.59 4.43 4.43 0 0 0-3.62 1.32 4.11 4.11 0 0 0-1.09 2.61 2.55 2.55 0 0 0 1.64 2.32c1.1.54 3 .81 5.85.81 1 0 2 0 3.15-.08s2.26-.14 3.38-.24Zm8.67 7.2v-8.34a2.28 2.28 0 0 1 2.05 1 6.38 6.38 0 0 1 .62 3.33 5.61 5.61 0 0 1-.67 3.14 2.29 2.29 0 0 1-2.01.91Z" 
                  transform="translate(-.11 -.06)"
                  className="dark:fill-white fill-gray-900"
                />
                <path 
                  d="M458 55.31a2.3 2.3 0 0 1-2-1 5.61 5.61 0 0 1-.67-3.14 6.38 6.38 0 0 1 .62-3.33 2.28 2.28 0 0 1 2.05-1Zm0 0v-8.38h16.51a4.39 4.39 0 0 0 1.84-.27.81.81 0 0 0 .52-.73 3.07 3.07 0 0 0-.9-1.67 38.48 38.48 0 0 0-3.81-3.89q-2.61-2.38-6.46-5.46l2.39-.21-2.67 2.5-6.34-6.2 1.25-5.27 23.07-11.07.47 7.09L467 29.1l.29-1.57q3.13 2.43 5.58 4.69a59.65 59.65 0 0 1 4.28 4.37 42.42 42.42 0 0 1 3.15 4.06 32 32 0 0 1 2.21 3.78 5.47 5.47 0 0 0 1.41 2 5.2 5.2 0 0 0 2.84.52h1.43v8.38c-1.27 0-2.39 0-3.39-.09a14.57 14.57 0 0 1-3.16-.57 29.34 29.34 0 0 1-4-1.58l4.71-.61a5.07 5.07 0 0 1-1.5 1.25 11 11 0 0 1-3.37 1.14 32.07 32.07 0 0 1-6.15.46Zm30.14 0v-8.38a2.28 2.28 0 0 1 2.05 1 6.48 6.48 0 0 1 .62 3.33 5.6 5.6 0 0 1-.68 3.14 2.28 2.28 0 0 1-1.98.91Z" 
                  transform="translate(-.11 -.06)"
                  className="dark:fill-white fill-gray-900"
                />
                <path 
                  d="M488.15 55.31a2.29 2.29 0 0 1-2-1 5.6 5.6 0 0 1-.68-3.14 6.36 6.36 0 0 1 .63-3.33 2.26 2.26 0 0 1 2-1Zm0 0v-8.38h5.1a2.73 2.73 0 0 0 1.87-.44 2.24 2.24 0 0 0 .3-1.66c-.05-.57-.17-1.7-.37-3.39s-.45-3.68-.73-6-.59-4.64-.9-7.06-.6-4.64-.89-6.68-.51-3.67-.68-4.85l6.14-.36q.39 3.85.82 8.22t.84 8.63q.41 4.26.71 7.78t.45 5.61a10.17 10.17 0 0 1-.25 3.46 9.79 9.79 0 0 1-1.72 3 4.74 4.74 0 0 1-2.56 1.73 18.53 18.53 0 0 1-4.46.41ZM510.54 55.31q-.78-8.81-1.85-18.42t-2.5-20l6.24-.36q1.11 10.56 2 20.24t1.5 18.56Z" 
                  transform="translate(-.11 -.06)"
                  className="dark:fill-white fill-gray-900"
                />
              </svg>
            </motion.div>
          </Link>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center gap-4 pt-1 md:pt-1.5 lg:pt-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Side Buttons */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-lg bg-[#F0F2F5] dark:bg-[#3c4043] text-gray-900 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#5f6368] transition-colors"
                aria-label="بحث"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </motion.button>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/about"
                  className="px-4 py-2 text-sm font-bold border border-[#E64A5B] rounded-lg transition-all duration-200 block bg-white dark:bg-[#202124] text-[#E64A5B] hover:bg-[#E64A5B] hover:text-white"
                >
                  Om oss
                </Link>
              </motion.div>
              <motion.a
                href="https://ads.alkompis.se/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 text-sm font-bold text-white rounded-lg transition-all duration-200 cursor-pointer bg-[#E64A5B] hover:bg-[#d43d4f]"
              >
                Annonsera
              </motion.a>
            </div>
            <motion.button
              whileHover={{ rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full bg-gray-200 dark:bg-[#3c4043] text-yellow-500 dark:text-yellow-400 hover:bg-gray-300 dark:hover:bg-[#5f6368] transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? '🌙' : '☀️'}
            </motion.button>
            {/* Mobile Search Button */}
            <button
              onClick={() => setSearchOpen(true)}
              className="md:hidden p-2 rounded-lg bg-[#F0F2F5] dark:bg-[#3c4043] text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-[#5f6368] transition-colors"
              aria-label="بحث"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-[#F0F2F5] dark:bg-[#3c4043] text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-[#5f6368] transition-colors"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-200 dark:border-[#3c4043] py-4 bg-white dark:bg-[#202124]"
          >
            <div className="flex flex-col gap-2 pt-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#3c4043] rounded-lg transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <div className="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2 flex flex-col gap-2">
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-sm font-bold border border-[#E64A5B] rounded-lg transition-all duration-200 text-right block bg-white dark:bg-[#202124] text-[#E64A5B] hover:bg-[#E64A5B] hover:text-white"
                >
                  Om oss
                </Link>
                <a 
                  href="https://ads.alkompis.se/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-sm font-bold text-white rounded-lg transition-all duration-200 text-right cursor-pointer bg-[#E64A5B] hover:bg-[#d43d4f]"
                >
                  Annonsera
                </a>
              </div>
            </div>
          </motion.div>
        )}
        </div>
        
        {/* Search Modal */}
        <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      </motion.nav>
      
      {/* Breaking News Banner - Below navbar */}
      <motion.div 
        className={`fixed top-14 sm:top-16 md:top-[72px] lg:top-20 left-0 right-0 z-40 w-full ${showBanner ? 'pointer-events-auto' : 'pointer-events-none'}`}
        initial={{ opacity: 1, y: 0 }}
        animate={{ 
          opacity: showBanner ? 1 : 0,
          y: showBanner ? 0 : -10
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <BreakingNewsBanner />
      </motion.div>
    </>
  )
}

