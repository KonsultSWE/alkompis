import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import NewsCard from '@/components/NewsCard'
import ArticleImage from '@/components/ArticleImage'
import articlesData from '@/data/articles.json'
import ShareButtons from '@/components/ShareButtons'
import FormattedDate from '@/components/FormattedDate'
import ReadingTime from '@/components/ReadingTime'
import LatestNewsSection from '@/components/LatestNewsSection'
import AdCard from '@/components/AdCard'
import CategoryList from '@/components/CategoryList'
import ArticleKeywords from '@/components/ArticleKeywords'
import ImageLightbox from '@/components/ImageLightbox'
import TableOfContents from '@/components/TableOfContents'
import { generateArticleMetadata, generateStructuredData } from '@/lib/seo'

interface ArticlePageProps {
  params: {
    slug: string
  }
}

// Helper function to extract YouTube video ID from URL
function getYouTubeVideoId(url: string): string | null {
  if (!url) return null
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return match && match[2].length === 11 ? match[2] : null
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const article = articlesData.find(a => a.slug === params.slug)
  if (!article) {
    return {}
  }
  return generateArticleMetadata(article)
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = articlesData.find(a => a.slug === params.slug)

  if (!article) {
    notFound()
  }

  // Check if article has video URL
  const videoUrl = (article as any).videoUrl
  const videoId = videoUrl ? getYouTubeVideoId(videoUrl) : null
  const isVideoArticle = article.type === 'video' && videoId

  // Get related articles (same category, excluding current)
  const relatedArticles = articlesData
    .filter(a => a.category === article.category && a.id !== article.id)
    .slice(0, 6)

  // Get latest news (excluding current article)
  const latestNews = [...articlesData]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .filter(a => a.id !== article.id)
    .slice(0, 8)

  // Get trending articles (excluding current)
  const trendingArticles = [...articlesData]
    .sort((a, b) => b.views - a.views)
    .filter(a => a.id !== article.id)
    .slice(0, 5)

  // Generate structured data for SEO
  const structuredData = generateStructuredData(article)
  const articleContent = `<p>${article.content}</p><p>هذا النص هو مثال على محتوى المقال. في التطبيق الحقيقي، سيكون هذا النص أكثر تفصيلاً ويحتوي على معلومات أعمق حول الموضوع المطروح. يمكن أن يتضمن المقال فقرات متعددة، اقتباسات، صور، وأقسام مختلفة.</p><p>نستمر في تقديم المزيد من التفاصيل والمعلومات المفيدة للقارئ. المقالة مصممة لتكون شاملة ومفيدة، مع التركيز على تقديم معلومات دقيقة وموثوقة.</p><h2>عنوان فرعي مهم</h2><p>هذا القسم يتناول جانباً إضافياً من الموضوع. يمكن أن يحتوي على معلومات إضافية، تحليلات، أو آراء الخبراء حول القضية المطروحة.</p>`

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-[#202124] w-full overflow-x-hidden" id="main-content">
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 w-full mt-0">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 w-full">
          {/* Main Article Content */}
          <article className="lg:col-span-3 w-full min-w-0">
            {/* Article Keywords */}
            <div className="mb-4 sm:mb-6">
              <ArticleKeywords keywords={(article as any).keywords} />
            </div>
            
            {/* Article Header Image or Video */}
            {isVideoArticle ? (
              <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden shadow-xl md:shadow-2xl mb-4 sm:mb-6 md:mb-8 bg-gray-200 dark:bg-gray-800">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`}
                  title={article.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            ) : (
              <ImageLightbox src={article.image} alt={article.title}>
                <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden shadow-xl md:shadow-2xl mb-4 sm:mb-6 md:mb-8 bg-gray-200 dark:bg-gray-800">
                  <ArticleImage
                    src={article.image}
                    alt={article.title}
                    priority
                  />
                </div>
              </ImageLightbox>
            )}

            {/* Article Header */}
            <header className="mb-4 sm:mb-6 md:mb-8 w-full">
              <span className="inline-block px-2 sm:px-3 py-1 bg-red-600 text-white rounded text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
                {article.category}
              </span>
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-dark-text mb-3 sm:mb-4 leading-tight break-words">
                {article.title}
              </h1>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 md:gap-3 lg:gap-4 text-xs sm:text-sm md:text-base text-gray-600 dark:text-dark-muted mb-4">
                <span className="whitespace-nowrap">بواسطة {article.author}</span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden md:inline"><FormattedDate date={article.date} format="long" /></span>
                <span className="md:hidden"><FormattedDate date={article.date} format="short" /></span>
                <span className="hidden sm:inline">•</span>
                <span className="whitespace-nowrap">👁️ {article.views.toLocaleString()}</span>
                <span className="hidden sm:inline">•</span>
                <ReadingTime content={article.content} />
              </div>
            </header>

            {/* Share Buttons */}
            <div className="mb-4 sm:mb-6">
              <ShareButtons slug={article.slug} title={article.title} />
            </div>

            {/* Table of Contents */}
            <div className="mb-6 hidden lg:block">
              <TableOfContents content={articleContent} />
            </div>

            {/* Article Content */}
            <div className="prose prose-sm sm:prose-base md:prose-lg dark:prose-invert max-w-none mb-6 sm:mb-8 md:mb-12 bg-white dark:bg-[#202124] p-4 sm:p-6 md:p-8 rounded-lg shadow-md w-full overflow-hidden">
              <div className="text-gray-700 dark:text-dark-text leading-relaxed text-sm sm:text-base md:text-lg lg:text-xl space-y-4 break-words">
                <p>{article.content}</p>
                <p>
                  هذا النص هو مثال على محتوى المقال. في التطبيق الحقيقي، سيكون هذا النص أكثر تفصيلاً ويحتوي على معلومات أعمق حول الموضوع المطروح. 
                  يمكن أن يتضمن المقال فقرات متعددة، اقتباسات، صور، وأقسام مختلفة.
                </p>
                <p>
                  نستمر في تقديم المزيد من التفاصيل والمعلومات المفيدة للقارئ. المقالة مصممة لتكون شاملة ومفيدة، مع التركيز على تقديم معلومات دقيقة وموثوقة.
                </p>
                <h2 className="text-2xl font-bold mt-8 mb-4 text-gray-900 dark:text-dark-text">
                  عنوان فرعي مهم
                </h2>
                <p>
                  هذا القسم يتناول جانباً إضافياً من الموضوع. يمكن أن يحتوي على معلومات إضافية، تحليلات، أو آراء الخبراء حول القضية المطروحة.
                </p>
              </div>
            </div>

            {/* Ad Block after content */}
            <section className="mb-6 sm:mb-8 md:mb-12">
              <AdCard index={1} />
            </section>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <section className="mt-6 sm:mt-8 md:mt-12 lg:mt-16">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 md:mb-6 text-gray-900 dark:text-dark-text">
                  مقالات ذات صلة
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                  {relatedArticles.map((relatedArticle, index) => (
                    <NewsCard
                      key={relatedArticle.id}
                      id={relatedArticle.id}
                      slug={relatedArticle.slug}
                      title={relatedArticle.title}
                      category={relatedArticle.category}
                      image={relatedArticle.image}
                      date={relatedArticle.date}
                      views={relatedArticle.views}
                      index={index}
                      type={relatedArticle.type}
                      videoUrl={(relatedArticle as any).videoUrl}
                    />
                  ))}
                </div>
              </section>
            )}
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-4 sm:space-y-6 md:space-y-8 w-full min-w-0 mt-6 lg:mt-0">
            {/* Latest News Section */}
            <section className="bg-white dark:bg-[#202124] p-3 sm:p-4 md:p-6 rounded-lg shadow-md">
              <LatestNewsSection articles={latestNews} title="آخر الأخبار" />
            </section>

            {/* Trending Section */}
            <section className="bg-white dark:bg-[#202124] p-3 sm:p-4 md:p-6 rounded-lg shadow-md">
              <h2 className="text-base sm:text-lg md:text-xl font-bold mb-3 sm:mb-4 text-gray-900 dark:text-dark-text">
                الأكثر قراءة
              </h2>
              <CategoryList articles={trendingArticles} title="" />
            </section>

            {/* Ad Block in Sidebar */}
            <div className="sticky top-16 sm:top-20 md:top-24">
              <AdCard index={2} />
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </main>
  )
}

