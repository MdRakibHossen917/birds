import { useEffect } from 'react'
import { Link } from 'react-router'
import { FaTimes, FaWhatsapp, FaCheck, FaClock, FaExternalLinkAlt } from 'react-icons/fa'

function BlogArticleModal({ post, onClose }) {
  useEffect(() => {
    if (!post) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [post, onClose])

  if (!post) return null

  const sections = post.fullContent.split('\n\n## ').map((section, index) => {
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

  const whatsappText = encodeURIComponent(
    `Assalamu Alaikum HK Aviary BD, I just read "${post.title}" on your blog and have a question about lovebird care / mutations.`
  )

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#141C19]/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-[#FAF9F6] border border-[#E8E3DA] rounded-3xl overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="bg-white border-b border-[#E8E3DA] px-5 sm:px-7 py-4 flex items-center justify-between gap-4 shrink-0">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] font-semibold px-2.5 py-1 rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#4A5550]">
              <FaClock className="w-3 h-3 text-[#C86D51]" />
              {post.readingTime}
            </span>
            {post.nfs && (
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] font-semibold px-2.5 py-1 rounded-full bg-[#C86D51]/12 text-[#B05A40]">
                NFS
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to={`/blog/${post.id}`}
              onClick={onClose}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-[#4A5550] hover:text-[#1E4D3B] px-3 py-1.5 rounded-full border border-[#E8E3DA] bg-[#FAF9F6] transition-colors"
            >
              <span>Full Page</span>
              <FaExternalLinkAlt className="w-2.5 h-2.5" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close article reader"
              className="w-9 h-9 rounded-full bg-[#FAF9F6] border border-[#E8E3DA] text-[#141C19] hover:border-[#C86D51] hover:text-[#C86D51] flex items-center justify-center transition-colors cursor-pointer"
            >
              <FaTimes className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Article Content */}
        <div className="overflow-y-auto px-5 sm:px-8 py-6 sm:py-8 space-y-7">
          <div className="rounded-2xl overflow-hidden border border-[#E8E3DA] bg-[#F3EFE8] aspect-[16/9]">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#4A5550] mb-3">
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.author}</span>
            </div>
            <h2
              id="blog-modal-title"
              className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#141C19] tracking-tight"
            >
              {post.title}
            </h2>
          </div>

          {post.takeaways && post.takeaways.length > 0 && (
            <div className="bg-white border border-[#E8E3DA] rounded-2xl p-5 sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1E4D3B] font-semibold mb-3.5">
                Key Aviary Takeaways
              </p>
              <ul className="space-y-2.5">
                {post.takeaways.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#141C19]">
                    <span className="w-5 h-5 rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B] flex items-center justify-center shrink-0 mt-0.5">
                      <FaCheck className="w-2.5 h-2.5" />
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-6 text-[#4A5550] text-base leading-relaxed">
            {sections.map((section, idx) => (
              <div key={idx}>
                {section.type === 'paragraph' && (
                  <p className="text-base sm:text-[17px] text-[#141C19]/90 leading-relaxed whitespace-pre-line">
                    {section.content}
                  </p>
                )}
                {section.type === 'section' && (
                  <div>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#141C19] mb-3">
                      {section.heading}
                    </h3>
                    <div className="space-y-3">
                      {section.content.split('\n').map((line, lineIdx) => {
                        if (line.startsWith('- ') || line.startsWith('* ')) {
                          const text = line.substring(2)
                          const parts = text.split('**')
                          return (
                            <div key={lineIdx} className="flex items-start gap-3 pl-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C86D51] mt-2.5 shrink-0" />
                              <span>
                                {parts.map((part, pIdx) =>
                                  pIdx % 2 === 1 ? (
                                    <strong key={pIdx} className="text-[#141C19] font-semibold">
                                      {part}
                                    </strong>
                                  ) : (
                                    <span key={pIdx}>{part}</span>
                                  )
                                )}
                              </span>
                            </div>
                          )
                        }
                        if (line.includes('**')) {
                          const parts = line.split('**')
                          return (
                            <p key={lineIdx}>
                              {parts.map((part, pIdx) =>
                                pIdx % 2 === 1 ? (
                                  <strong key={pIdx} className="text-[#141C19] font-semibold">
                                    {part}
                                  </strong>
                                ) : (
                                  <span key={pIdx}>{part}</span>
                                )
                              )}
                            </p>
                          )
                        }
                        return line.trim() ? <p key={lineIdx}>{line}</p> : null
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* WhatsApp Inquiry CTA */}
          <div className="bg-white border border-[#E8E3DA] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C86D51] font-semibold mb-1">
                Have a Bird or Care Question?
              </p>
              <p className="font-heading text-base sm:text-lg font-bold text-[#141C19]">
                Ask HK Aviary BD directly on WhatsApp
              </p>
            </div>
            <a
              href={`https://wa.me/8801737149420?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#1E4D3B] text-white px-5 py-3 rounded-full font-semibold text-sm hover:bg-[#163B2D] transition-colors shrink-0"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlogArticleModal
