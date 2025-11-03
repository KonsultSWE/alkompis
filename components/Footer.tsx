'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import NewsletterModal from './NewsletterModal'

const socialLinks = [
  { 
    name: 'Facebook', 
    href: 'https://www.facebook.com/alkompis', 
    hoverBg: '#2563eb',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    )
  },
  { 
    name: 'Instagram', 
    href: 'https://www.instagram.com/alkompis/', 
    hoverBg: 'linear-gradient(to right, #9333ea, #db2777, #ea580c)',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    )
  },
  { 
    name: 'X', 
    href: 'https://x.com/alkompis', 
    hoverBg: '#000000',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    )
  },
  { 
    name: 'YouTube', 
    href: 'https://www.youtube.com/@alkompis', 
    hoverBg: '#dc2626',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    )
  },
]

const quickLinks = [
  { name: 'الرئيسية', href: '/' },
  { name: 'الأخبار', href: '/category/news' },
  { name: 'الرأي', href: '/category/opinion' },
  { name: 'التلفزيون', href: '/category/tv' },
  { name: 'بودكاست', href: '/category/podcast' },
  { name: 'إكسترا', href: '/category/extra' },
]

export default function Footer() {
  const [newsletterOpen, setNewsletterOpen] = useState(false)

  return (
    <footer className="bg-gradient-to-b from-gray-50 to-gray-100 dark:from-[#202124] dark:to-[#171717] border-t border-gray-200 dark:border-[#3c4043] mt-8 sm:mt-12 md:mt-16 relative overflow-hidden w-full">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-red-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-10 md:py-12 lg:py-16 w-full">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10 mb-8 sm:mb-10 md:mb-12 w-full">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-gray-900 dark:text-white flex items-center gap-2">
              <span className="text-red-600">●</span>
              حول الموقع
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed mb-4 max-w-md break-words">
              الكومبيس هو موقع إخباري عربي حديث يقدم آخر الأخبار والتقارير من مختلف المجالات.
              نسعى لتقديم محتوى عالي الجودة وموثوق لقرائنا الكرام.
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.15, 
                    y: -3,
                    backgroundColor: social.hoverBg,
                    color: '#ffffff'
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-full flex items-center justify-center text-gray-700 dark:text-white transition-all duration-300 shadow-lg hover:shadow-xl bg-gray-200 dark:bg-[#3c4043]"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-gray-900 dark:text-white flex items-center gap-2">
              <span className="text-red-600">●</span>
              روابط سريعة
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-all duration-200 text-sm sm:text-base"
                  >
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    <span className="group-hover:translate-x-[-4px] transition-transform">{link.name}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact/Newsletter Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-gray-900 dark:text-white flex items-center gap-2">
              <span className="text-red-600">●</span>
              تواصل معنا
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-gray-600 dark:text-gray-300 text-sm">
                <span className="text-red-600 mt-1">📧</span>
                <span>info@alkompis.com</span>
              </div>
              <div className="flex items-start gap-3 text-gray-600 dark:text-gray-300 text-sm">
                <span className="text-red-600 mt-1">📞</span>
                <span>+46 123 456 789</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="relative mb-10 sm:mb-12"
        >
          <div className="bg-gradient-to-r from-red-600/20 via-red-700/20 to-red-600/20 rounded-2xl p-6 sm:p-8 border border-red-600/30 backdrop-blur-sm">
            <div className="text-center max-w-2xl mx-auto">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: 'spring' }}
                className="text-4xl sm:text-5xl mb-3 sm:mb-4"
              >
                📧
              </motion.div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-gray-900 dark:text-white">
                اشترك في النشرة الإخبارية
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base mb-4 sm:mb-6">
                احصل على آخر الأخبار والعروض الحصرية مباشرة في بريدك
              </p>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(220, 38, 38, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setNewsletterOpen(true)}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-xl text-sm sm:text-base font-semibold transition-all duration-300 shadow-lg hover:shadow-xl w-full sm:w-auto"
              >
                اشترك الآن
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="pt-6 sm:pt-8 border-t border-gray-200 dark:border-[#3c4043] text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
            © {new Date().getFullYear()} الكومبيس. جميع الحقوق محفوظة.
          </p>
          <div className="mt-3 flex items-center justify-center gap-4 text-xs text-gray-500 dark:text-gray-500">
            <Link href="#" className="hover:text-gray-700 dark:hover:text-gray-300 transition-colors">سياسة الخصوصية</Link>
            <span>•</span>
            <Link href="#" className="hover:text-gray-700 dark:hover:text-gray-300 transition-colors">شروط الاستخدام</Link>
          </div>
        </motion.div>
      </div>
      
      <NewsletterModal isOpen={newsletterOpen} onClose={() => setNewsletterOpen(false)} />
    </footer>
  )
}

