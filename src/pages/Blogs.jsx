import { Helmet } from 'react-helmet-async'
import { useState, useMemo } from 'react'
import { FaBookOpen } from 'react-icons/fa'
import { blogPosts, BLOG_CATEGORIES } from '../data/blogPosts.js'
import BlogArticleModal from '../components/BlogArticleModal.jsx'
import Reveal from '../components/Reveal.jsx'

function Blogs() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeArticle, setActiveArticle] = useState(null)

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'All') {
      return blogPosts
    }
    return blogPosts.filter((post) => post.category === selectedCategory)
  }, [selectedCategory])

  const getCategoryCount = (cat) => {
    if (cat === 'All') return blogPosts.length
    return blogPosts.filter((post) => post.category === cat).length
  }

  return (
    <>
      <Helmet>
        <title>Blogs - HK Aviary BD | Bird Articles &amp; Insights</title>
        <meta
          name="description"
          content="Read practical guides on lovebird mutations, genetics, seasonal care in Bangladesh, breeding routines, and championship stories from HK Aviary BD."
        />
        <meta
          name="keywords"
          content="bird blog, lovebird mutations, parblue opaline genetics, bird care tips bangladesh, HK Aviary BD"
        />
      </Helmet>

      <div className="bg-[#FAF9F6] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          {/* Header */}
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C86D51] font-semibold mb-3">
                <FaBookOpen className="w-3.5 h-3.5" />
                <span>Aviculture Journal</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141C19] tracking-tight mb-4">
                Bird Blog &amp; Care Guides
              </h1>
              <p className="text-base sm:text-lg text-[#4A5550] leading-relaxed">
                Practical notes on lovebird genetics, seasonal care in Dhaka, healthy breeding routines, and championship milestones.
              </p>
            </div>
          </Reveal>

          {/* Category Filter Pills */}
          <Reveal>
            <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10 md:mb-14">
              {BLOG_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category
                const count = getCategoryCount(category)
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#C86D51] border-[#C86D51] text-white'
                        : 'bg-white border-[#E8E3DA] text-[#4A5550] hover:border-[#C86D51]/60 hover:text-[#141C19]'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`font-mono text-[11px] px-1.5 py-0.5 rounded-full tabular-nums ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[#FAF9F6] text-[#4A5550]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>

          {/* Curated Article Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
            {filteredPosts.map((post, index) => (
              <Reveal key={post.id} delay={Math.min(index * 55, 220)}>
                <article
                  onClick={() => setActiveArticle(post)}
                  className="group bg-white rounded-2xl border border-[#E8E3DA] hover:border-[#C86D51]/70 transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col h-full cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F3EFE8]">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141C19]/45 via-transparent to-transparent" />
                    <div className="absolute bottom-3.5 right-3.5 font-mono text-[11px] font-medium text-[#FAF9F6] bg-[#141C19]/85 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-full">
                      {post.date}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold px-2.5 py-1 rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B]">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-2">
                        {post.nfs && (
                          <span className="font-mono text-[10px] uppercase tracking-[0.1em] font-semibold px-2 py-0.5 rounded-full bg-[#C86D51]/12 text-[#B05A40]">
                            NFS
                          </span>
                        )}
                        <span className="font-mono text-[11px] text-[#4A5550]">
                          {post.readingTime}
                        </span>
                      </div>
                    </div>

                    <h2 className="font-heading text-xl font-bold text-[#141C19] mb-2.5 line-clamp-2 group-hover:text-[#C86D51] transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-sm sm:text-[15px] text-[#4A5550] mb-6 leading-relaxed line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>

                    <div className="pt-4 border-t border-[#E8E3DA] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setActiveArticle(post)
                        }}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#141C19] group-hover:text-[#C86D51] transition-colors duration-200 cursor-pointer"
                      >
                        <span>Read More</span>
                        <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <BlogArticleModal post={activeArticle} onClose={() => setActiveArticle(null)} />
    </>
  )
}

export default Blogs
