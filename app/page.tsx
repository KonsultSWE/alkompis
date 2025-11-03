import Navbar from '@/components/Navbar'
import NewsCard from '@/components/NewsCard'
import VideoCard from '@/components/VideoCard'
import CategoryList from '@/components/CategoryList'
import Footer from '@/components/Footer'
import AdCard from '@/components/AdCard'
import FeaturedNewsGrid from '@/components/FeaturedNewsGrid'
import CategoryTabs from '@/components/CategoryTabs'
import TrendingSection from '@/components/TrendingSection'
import CategorySection from '@/components/CategorySection'
import FormattedDate from '@/components/FormattedDate'
import Image from 'next/image'
import Link from 'next/link'
import articlesData from '@/data/articles.json'

export default function Home() {
  // Sort all articles by date (newest first)
  const sortedArticles = [...articlesData].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  // Main featured article (latest)
  const featuredArticle = sortedArticles[0]
  
  // Secondary featured articles (next 3)
  const secondaryFeatured = sortedArticles.slice(1, 4)
  
  // Trending articles (sorted by views, top 5)
  const trendingArticles = [...sortedArticles]
    .sort((a, b) => b.views - a.views)
    .slice(0, 5)
  
  // Most read articles (top 5)
  const mostReadArticles = [...sortedArticles]
    .sort((a, b) => b.views - a.views)
    .slice(0, 5)
  
  // Video articles (must have both type 'video' and videoUrl)
  const videoArticles = sortedArticles
    .filter(article => article.type === 'video' && (article as any).videoUrl)
    .slice(0, 6)
  
  // Category-based articles
  const politicsArticles = sortedArticles
    .filter(article => article.category === 'الرئيسية')
    .slice(0, 6)
  
  const techArticles = sortedArticles
    .filter(article => article.category === 'التكنولوجيا')
    .slice(0, 6)
  
  const sportsArticles = sortedArticles
    .filter(article => article.category === 'الأخبار')
    .slice(0, 6)

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-[#202124] w-full overflow-x-hidden">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 w-full">
        {/* Main Featured Hero Section */}
        <section className="mb-6 md:mb-8 w-full">
          <Link href={`/article/${featuredArticle.slug}`}>
            <div className="relative w-full aspect-[16/9] rounded-lg md:rounded-xl overflow-hidden shadow-xl md:shadow-2xl group cursor-pointer">
              <Image
                src={featuredArticle.image}
                alt={featuredArticle.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                priority
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-6 lg:p-8 xl:p-12 text-white">
                <div className="max-w-4xl w-full">
                  <span className="inline-block px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-red-600 rounded md:rounded-lg text-xs sm:text-sm font-semibold mb-2 sm:mb-3 md:mb-4">
                    {featuredArticle.category}
                  </span>
                  <h1 className="text-lg sm:text-xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold mb-2 sm:mb-3 md:mb-4 group-hover:text-red-400 transition-colors leading-tight line-clamp-3 sm:line-clamp-none break-words">
                    {featuredArticle.title}
                  </h1>
                  <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-gray-200 mb-3 sm:mb-4 md:mb-6 line-clamp-2 hidden sm:block break-words">
                    {featuredArticle.content}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 md:gap-3 lg:gap-4 text-[10px] sm:text-xs md:text-sm lg:text-base text-gray-300">
                    <span className="whitespace-nowrap">بواسطة {featuredArticle.author}</span>
                    <span className="hidden sm:inline">•</span>
                    <span className="hidden md:inline"><FormattedDate date={featuredArticle.date} format="long" /></span>
                    <span className="md:hidden"><FormattedDate date={featuredArticle.date} format="short" /></span>
                    <span className="hidden sm:inline">•</span>
                    <span className="whitespace-nowrap">👁️ {featuredArticle.views.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </section>

        {/* Secondary Featured Articles */}
        <section className="mb-12">
          <FeaturedNewsGrid articles={secondaryFeatured} />
        </section>

        {/* Ad Block */}
        <section className="mb-12">
          <AdCard index={0} />
        </section>

        {/* Main Content Area with Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12 w-full">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-4 sm:space-y-6 md:space-y-8 w-full min-w-0">
            {/* Category Tabs */}
            <div className="w-full">
              <CategoryTabs />
            </div>

            {/* Videos Section */}
            {videoArticles.length > 0 && (
              <section>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 mb-4 sm:mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-dark-text">
                    آخر الفيديوهات
                  </h2>
                  <Link href="/category/tv" className="text-red-600 dark:text-red-400 hover:underline text-xs sm:text-sm font-medium">
                    عرض الكل →
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-2 sm:gap-3">
                  {videoArticles.map((video, index) => (
                    <VideoCard
                      key={video.id}
                      id={video.id}
                      slug={video.slug}
                      title={video.title}
                      image={video.image}
                      date={video.date}
                      views={video.views}
                      index={index}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Category Sections */}
            {politicsArticles.length > 0 && (
              <CategorySection category="الرئيسية" articles={politicsArticles} />
            )}
            
            {techArticles.length > 0 && (
              <CategorySection category="التكنولوجيا" articles={techArticles} />
            )}
            
            {sportsArticles.length > 0 && (
              <CategorySection category="الأخبار" articles={sportsArticles} />
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-6 sm:space-y-7 md:space-y-8 w-full min-w-0">
            {/* Trending Section */}
            <TrendingSection articles={trendingArticles} />

            {/* Most Read Section */}
            <section>
              <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-gray-900 dark:text-dark-text">
                الأكثر قراءة
              </h2>
              <CategoryList articles={mostReadArticles} title="" />
            </section>

            {/* Ad Block in Sidebar */}
            <div className="sticky top-20 sm:top-24">
              <AdCard index={1} />
            </div>
          </aside>
        </div>

        {/* Bottom Ad Block */}
        <section className="mb-12">
          <AdCard index={2} />
        </section>
      </div>

      <Footer />
    </main>
  )
}
