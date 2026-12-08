import { Helmet } from 'react-helmet-async'
import { useParams, Link } from 'react-router'
import { FaWhatsapp, FaCheck, FaClock } from 'react-icons/fa'
import { blogPosts } from '../data/blogPosts.js'

function BlogDetail() {
  const { id } = useParams()
  const numericId = Number(id)
  const post = blogPosts.find((item) => item.id === numericId) || blogPosts[0]
  const relatedPosts = blogPosts.filter((item) => item.id !== post.id).slice(0, 3)

  const parseContent = (content) => {
    return content.split('\n\n## ').map((section, index) => {
      if (index === 0) {
        return { type: 'paragraph', content: section.trim() }
      }
      const [heading, ...rest] = section.split('\n')
      return {
        type: 'section',
        heading: heading.trim(),
        content: rest.join('\n').trim(),
      }
    })
  }

  const contentSections = parseContent(post.fullContent)
  const whatsappText = encodeURIComponent(
    `Assalamu Alaikum HK Aviary BD, I just read "${post.title}" and have a question about lovebird care / mutations.`
  )

  return (
    <>
      <Helmet>
        <title>{post.title} - HK Aviary BD | Blog Details</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <div className="bg-[#FAF9F6] min-h-screen py-10 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E4D3B] hover:text-[#C86D51] mb-8 transition-colors"
          >
            <span>←</span>
            <span>Back to Blogs</span>
          </Link>

          <article className="bg-white border border-[#E8E3DA] rounded-3xl overflow-hidden mb-10">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#F3EFE8]">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-10 border-b border-[#E8E3DA]">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="font-mono text-xs uppercase tracking-[0.1em] font-semibold px-3 py-1 rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B]">
                  {post.category}
                </span>
                {post.nfs && (
                  <span className="font-mono text-xs uppercase tracking-[0.1em] font-semibold px-3 py-1 rounded-full bg-[#C86D51]/12 text-[#B05A40]">
                    NFS
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#4A5550]">
                  <FaClock className="w-3 h-3 text-[#C86D51]" />
                  {post.readingTime}
                </span>
                <span className="font-mono text-xs text-[#4A5550]">{post.date}</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141C19] tracking-tight mb-3">
                {post.title}
              </h1>

              <p className="font-mono text-xs text-[#4A5550]">{post.author}</p>
            </div>

            <div className="p-6 sm:p-10 space-y-8">
              {post.takeaways && post.takeaways.length > 0 && (
                <div className="bg-[#FAF9F6] border border-[#E8E3DA] rounded-2xl p-5 sm:p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1E4D3B] font-semibold mb-3.5">
                    Key Aviary Takeaways
                  </p>
                  <ul className="space-y-2.5">
                    {post.takeaways.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#141C19]">
                        <span className="w-5 h-5 rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B] flex items-center justify-center shrink-0 mt-0.5">
                          <FaCheck className="w-2.5 h-2.5" />
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {contentSections.map((section, index) => (
                <div key={index}>
                  {section.type === 'paragraph' && (
                    <p className="text-base sm:text-lg text-[#4A5550] leading-relaxed whitespace-pre-line">
                      {section.content}
                    </p>
                  )}
                  {section.type === 'section' && (
                    <div>
                      <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#141C19] mb-4">
                        {section.heading}
                      </h2>
                      <div className="text-base sm:text-lg text-[#4A5550] leading-relaxed space-y-3">
                        {section.content.split('\n').map((line, lineIndex) => {
                          if (line.startsWith('- ') || line.startsWith('* ')) {
                            const text = line.substring(2)
                            const parts = text.split('**')
                            return (
                              <div key={lineIndex} className="flex items-start gap-3 pl-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C86D51] mt-2.5 shrink-0" />
                                <span>
                                  {parts.map((part, partIndex) =>
                                    partIndex % 2 === 1 ? (
                                      <strong key={partIndex} className="text-[#141C19] font-semibold">
                                        {part}
                                      </strong>
                                    ) : (
                                      <span key={partIndex}>{part}</span>
                                    )
                                  )}
                                </span>
                              </div>
                            )
                          }
                          if (line.includes('**')) {
                            const parts = line.split('**')
                            return (
                              <p key={lineIndex}>
                                {parts.map((part, partIndex) =>
                                  partIndex % 2 === 1 ? (
                                    <strong key={partIndex} className="text-[#141C19] font-semibold">
                                      {part}
                                    </strong>
                                  ) : (
                                    <span key={partIndex}>{part}</span>
                                  )
                                )}
                              </p>
                            )
                          }
                          return line.trim() ? <p key={lineIndex}>{line}</p> : null
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              <div className="bg-[#FAF9F6] border border-[#E8E3DA] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#C86D51] font-semibold mb-1">
                    Have a Bird or Care Question?
                  </p>
                  <p className="font-heading text-lg font-bold text-[#141C19]">
                    Message HK Aviary BD on WhatsApp
                  </p>
                </div>
                <a
                  href={`https://wa.me/8801737149420?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#1E4D3B] text-white px-5 py-3 rounded-full font-semibold text-sm hover:bg-[#163B2D] transition-colors shrink-0"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </article>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#141C19] mb-5">
              More from HK Aviary BD
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  to={`/blog/${related.id}`}
                  className="group bg-white border border-[#E8E3DA] hover:border-[#C86D51]/70 rounded-2xl p-4 transition-colors flex flex-col"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1E4D3B] font-semibold mb-2">
                    {related.category}
                  </span>
                  <h3 className="font-heading text-base font-bold text-[#141C19] group-hover:text-[#C86D51] transition-colors line-clamp-2 mb-2 flex-grow">
                    {related.title}
                  </h3>
                  <span className="font-mono text-xs text-[#4A5550]">{related.readingTime}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default BlogDetail
