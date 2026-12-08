import { Helmet } from 'react-helmet-async'
import { useState } from 'react'
import { FaAppleAlt, FaHome, FaHeartbeat, FaHeart, FaCheck, FaChevronLeft, FaChevronRight, FaChevronDown } from 'react-icons/fa'
import Header from '../components/Header.jsx'
import AviaryVideoShowcase from '../components/AviaryVideoShowcase.jsx'
import { AviaryShowcaseDemo } from '@/components/ui/demo'
import Reveal from '../components/Reveal.jsx'

function Home() {
  const [loadedImages, setLoadedImages] = useState({})
  const [currentSlide, setCurrentSlide] = useState(0)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)

  const galleryImages = [
    { src: new URL('../assets/LoveBirds/Perblue fisher.jpg', import.meta.url).href, id: 'img1', mutation: 'Parblue' },
    { src: new URL('../assets/LoveBirds/birds4.jpg', import.meta.url).href, id: 'img2', mutation: 'Cobalt Blue' },
    { src: new URL('../assets/LoveBirds/birds5.jpg', import.meta.url).href, id: 'img3', mutation: 'Parblue Fischer' },
    { src: new URL('../assets/LoveBirds/birds29.jpg', import.meta.url).href, id: 'img4', mutation: 'Blue/Violet Hues' },
    { src: new URL('../assets/LoveBirds/birds7.jpg', import.meta.url).href, id: 'img5', mutation: 'Lutino Fischer' },
    { src: new URL('../assets/LoveBirds/birds10.jpg', import.meta.url).href, id: 'img6', mutation: 'Pastel Blue' },
    { src: new URL('../assets/LoveBirds/birds11.jpg', import.meta.url).href, id: 'img7', mutation: 'Violet Cobalt' },
    { src: new URL('../assets/LoveBirds/76.jpg', import.meta.url).href, id: 'img8', mutation: 'Blue Euwing & Turquoise' },
    { src: new URL('../assets/LoveBirds/Perblue fisher.jpg', import.meta.url).href, id: 'img9', mutation: 'Perblue Fischer' },
    { src: new URL('../assets/LoveBirds/72.jpg', import.meta.url).href, id: 'img10', mutation: 'Blue Euwing' },
    { src: new URL('../assets/LoveBirds/73.jpg', import.meta.url).href, id: 'img11', mutation: 'Wild-type' },
    { src: new URL('../assets/LoveBirds/71.jpg', import.meta.url).href, id: 'img12', mutation: 'Green Euwing' },
  ]

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX)
    setTouchEnd(0)
  }

  const handleTouchEnd = (e) => {
    const endX = e.changedTouches[0].clientX
    setTouchEnd(endX)
    if (!touchStart) return
    const distance = touchStart - endX
    if (distance > 50) {
      setCurrentSlide((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1))
    } else if (distance < -50) {
      setCurrentSlide((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1))
    }
  }

  const handleImageLoad = (imageId) => {
    setLoadedImages((prev) => ({ ...prev, [imageId]: true }))
  }

  const popularBirds = [
    {
      name: 'Champion',
      image: new URL('../assets/LoveBirds/Image-2026-01.jpg', import.meta.url).href,
      badge: 'Title Holder',
      tone: 'terracotta',
      description: 'Upcoming Title Holder - Exceptional beauty and quality, ready to take the crown.',
      link: '/lovebird/2',
    },
    {
      name: 'Opaline Fischer Violet Pied',
      image: new URL('../assets/LoveBirds/Image-2026-04.jpg', import.meta.url).href,
      badge: 'Exotic Pair',
      tone: 'emerald',
      description: 'A stunning pair featuring a Green Opaline Fischer and a Violet Pied mutation, both showcasing perfect eye-rings.',
      link: '/lovebird/4',
    },
    {
      name: 'Perblue Opaline',
      image: new URL('../assets/LoveBirds/Image-2026-05.jpg', import.meta.url).href,
      badge: 'Best in Show',
      tone: 'terracotta',
      description: 'Quality perblue opaline baby (Mango Head).',
      link: '/lovebird/5',
    },
    {
      name: 'Perblue Fisher',
      image: new URL('../assets/LoveBirds/Image-2026-03.jpg', import.meta.url).href,
      badge: 'Elite Selection',
      tone: 'emerald',
      description: 'A vibrant mutation featuring a solid bright yellow body, a striking deep red mask, and the signature bold white eye-ring.',
      link: '/lovebird/lutino-fischer',
    },
    {
      name: 'Green Opaline',
      image: new URL('../assets/LoveBirds/Image-2026-02.jpg', import.meta.url).href,
      badge: 'Wild Type',
      tone: 'emerald',
      description: 'Classic wild-type green opaline with a bright orange-red mask and bold white eye-ring.',
      link: '/lovebird/standard-green',
    },
    {
      name: 'Parblue Fischer',
      image: new URL('../assets/LoveBirds/Image-2026-07.jpg', import.meta.url).href,
      badge: 'Exotic Pastel',
      tone: 'terracotta',
      description: 'A beautiful blue-series mutation with a soft yellow-to-peach mask, turquoise/cobalt body feathers, and a prominent white eye-ring.',
      link: '/lovebird/parblue-fischer',
    },
  ]

  const careTips = [
    {
      title: 'Feeding',
      subtitle: 'Balanced Daily Nutrition',
      icon: FaAppleAlt,
      accent: 'terracotta',
      items: [
        'Provide fresh water daily and change it regularly',
        'Offer a variety of seeds, fruits, and vegetables',
        'Avoid feeding chocolate, avocado, or caffeine',
        'Clean food dishes regularly to prevent bacteria',
      ],
    },
    {
      title: 'Housing',
      subtitle: 'Safe Aviary Habitat',
      icon: FaHome,
      accent: 'emerald',
      items: [
        "Ensure adequate cage size for your bird's species",
        'Provide perches of different sizes and materials',
        'Keep cage clean and well-ventilated',
        'Place cage away from drafts and direct sunlight',
      ],
    },
    {
      title: 'Health',
      subtitle: 'Preventive Avian Wellness',
      icon: FaHeartbeat,
      accent: 'emerald',
      items: [
        'Schedule regular veterinary check-ups',
        'Watch for signs of illness or distress',
        'Provide opportunities for exercise and flight',
        'Maintain proper hygiene and cleanliness',
      ],
    },
    {
      title: 'Socialization',
      subtitle: 'Enrichment & Bonding',
      icon: FaHeart,
      accent: 'terracotta',
      items: [
        'Spend quality time with your bird daily',
        'Provide toys for mental stimulation',
        'Train with positive reinforcement techniques',
        "Understand your bird's body language and signals",
      ],
    },
  ]

  const faqs = [
    {
      question: 'What type of lovebirds do you have?',
      answer:
        "We specialize in various types of lovebirds including Fischer's Lovebirds, Perblue Opaline, and other beautiful mutations. Each bird is carefully bred for quality and health.",
    },
    {
      question: 'How do I care for a lovebird?',
      answer:
        'Lovebirds need a spacious cage, fresh water daily, a balanced diet of seeds, fruits, and vegetables, regular interaction, and proper veterinary care. They are social birds and thrive with attention and companionship.',
    },
    {
      question: 'Are lovebirds good pets for beginners?',
      answer:
        "Yes! Lovebirds can be excellent pets for beginners. They are relatively easy to care for, have playful personalities, and don't require as much space as larger parrots. However, they do need daily attention and socialization.",
    },
    {
      question: 'How long do lovebirds live?',
      answer:
        'With proper care, lovebirds can live 10-15 years on average. Some have been known to live even longer with excellent nutrition, veterinary care, and a stress-free environment.',
    },
    {
      question: 'Do lovebirds need to be in pairs?',
      answer:
        "While lovebirds are known for forming strong pair bonds, a single lovebird can be perfectly happy with sufficient human interaction and attention. If you can't spend much time with your bird daily, keeping them in pairs is recommended.",
    },
    {
      question: 'What should I feed my lovebird?',
      answer:
        'A balanced diet includes high-quality pellets, fresh vegetables (leafy greens, carrots, bell peppers), fruits in moderation, and some seeds. Avoid avocado, chocolate, caffeine, and salty foods as they are toxic to birds.',
    },
  ]

  return (
    <>
      <Helmet>
        <title>Home - HK Aviary BD | Discover Bird Species &amp; Care Guides</title>
        <meta
          name="description"
          content="Discover the fascinating world of birds, their habitats, and comprehensive care guides. Explore popular bird species and learn essential bird care tips."
        />
        <meta name="keywords" content="birds, bird species, bird care, bird aviary, pet birds, bird watching" />
      </Helmet>

      <div className="min-h-screen bg-[#FAF9F6]">
        <Header />

        {/* Popular Bird Species */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24">
          <Reveal>
            <div className="mb-10 md:mb-14 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C86D51] font-semibold mb-3">
                Curated Mutations
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141C19] tracking-tight">
                Popular Bird Species
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#4A5550] leading-relaxed">
                Explore our collection of select lovebird mutations and learn their traits, lineage, and care standards.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
            {popularBirds.map((bird, index) => (
              <Reveal key={bird.link} delay={index * 60}>
                <div className="group bg-white rounded-2xl border border-[#E8E3DA] hover:border-[#C86D51]/70 transition-colors duration-300 overflow-hidden flex flex-col h-full">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EFE8]">
                    <img
                      src={bird.image}
                      alt={bird.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-grow">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-[0.1em] font-semibold px-2.5 py-1 rounded-full ${
                          bird.tone === 'terracotta'
                            ? 'bg-[#C86D51]/12 text-[#B05A40]'
                            : 'bg-[#1E4D3B]/10 text-[#1E4D3B]'
                        }`}
                      >
                        {bird.badge}
                      </span>
                      <span className="font-mono text-[11px] text-[#4A5550]">Agapornis</span>
                    </div>

                    <h3 className="font-heading text-xl font-bold text-[#141C19] group-hover:text-[#C86D51] transition-colors">
                      {bird.name}
                    </h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Interactive Aviary Conveyor Showcase */}
        <AviaryShowcaseDemo />

        {/* Wings of Nature Gallery */}
        <section className="bg-[#F3EFE8]/70 md:border-y md:border-[#E8E3DA] py-16 md:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#1E4D3B] font-semibold mb-3">
                  Aviary Gallery
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141C19] tracking-tight mb-4">
                  Wings of Nature
                </h2>
                <p className="text-base sm:text-lg text-[#4A5550] leading-relaxed">
                  Explore our collection of lovebird mutations captured across the aviary.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="max-w-6xl mx-auto">
                <div className="bg-white border border-[#E8E3DA] rounded-3xl p-2.5 sm:p-4">
                  <div
                    className="relative overflow-hidden rounded-2xl bg-[#141C19]"
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                  >
                    <div
                      className="flex transition-transform duration-500 ease-out"
                      style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                    >
                      {galleryImages.map((image) => (
                        <div key={image.id} className="w-full flex-shrink-0 relative">
                          <div className="relative h-[320px] sm:h-[420px] md:h-[520px] lg:h-[560px] overflow-hidden">
                            {!loadedImages[`slider-${image.id}`] && (
                              <div className="absolute inset-0 bg-[#EAE5DC] animate-pulse z-10" />
                            )}
                            <img
                              src={image.src}
                              alt={image.mutation}
                              loading="lazy"
                              onLoad={() => handleImageLoad(`slider-${image.id}`)}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#141C19]/85 via-[#141C19]/20 to-transparent" />
                            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                              <div>
                                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F3EFE8]/85 block mb-1">
                                  HK Aviary BD · Mutation Showcase
                                </span>
                                <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-white">
                                  {image.mutation}
                                </h3>
                              </div>
                              <span className="font-mono text-xs text-white/90 bg-[#141C19]/60 backdrop-blur-sm border border-white/20 px-3 py-1.5 rounded-full self-start sm:self-auto">
                                {String(currentSlide + 1).padStart(2, '0')} / {String(galleryImages.length).padStart(2, '0')}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => setCurrentSlide((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1))}
                      className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FAF9F6]/90 hover:bg-white text-[#141C19] border border-[#E8E3DA] flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Previous slide"
                    >
                      <FaChevronLeft className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => setCurrentSlide((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1))}
                      className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FAF9F6]/90 hover:bg-white text-[#141C19] border border-[#E8E3DA] flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Next slide"
                    >
                      <FaChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap justify-center items-center gap-2 pt-4 pb-2">
                    {galleryImages.map((image, index) => (
                      <button
                        key={image.id}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          index === currentSlide
                            ? 'bg-[#C86D51] w-7'
                            : 'bg-[#D8D1C5] hover:bg-[#B8B0A2] w-2'
                        }`}
                        aria-label={`Go to slide ${index + 1}: ${image.mutation}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Aviary Video Showcase */}
        <AviaryVideoShowcase />

        {/* Bird Care Tips */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C86D51] font-semibold mb-3">
                Care Standards
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141C19] tracking-tight mb-4">
                Bird Care Tips
              </h2>
              <p className="text-base sm:text-lg text-[#4A5550] leading-relaxed">
                Essential guidelines to keep your feathered companions healthy, enriched, and thriving.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7">
            {careTips.map((tip, idx) => {
              const Icon = tip.icon
              const isTerracotta = tip.accent === 'terracotta'
              return (
                <Reveal key={tip.title} delay={idx * 60}>
                  <div className="bg-white border border-[#E8E3DA] rounded-2xl p-6 sm:p-8 h-full hover:border-[#C86D51]/50 transition-colors duration-300">
                    <div className="flex items-center gap-4 mb-6">
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center shrink-0 ${
                          isTerracotta
                            ? 'bg-[#C86D51]/12 text-[#C86D51] border border-[#C86D51]/25'
                            : 'bg-[#1E4D3B]/10 text-[#1E4D3B] border border-[#1E4D3B]/20'
                        }`}
                      >
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4A5550]">
                          {tip.subtitle}
                        </p>
                        <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#141C19]">
                          {tip.title}
                        </h3>
                      </div>
                    </div>

                    <ul className="space-y-3.5">
                      {tip.items.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              isTerracotta
                                ? 'bg-[#C86D51]/12 text-[#C86D51]'
                                : 'bg-[#1E4D3B]/10 text-[#1E4D3B]'
                            }`}
                          >
                            <FaCheck className="w-2.5 h-2.5" />
                          </span>
                          <span className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="bg-[#F3EFE8]/60 border-t border-[#E8E3DA] py-16 md:py-20 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center mb-10 md:mb-14">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#1E4D3B] font-semibold mb-3">
                  Common Inquiries
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141C19] tracking-tight mb-4">
                  Frequently Asked Questions
                </h2>
                <p className="text-base sm:text-lg text-[#4A5550] leading-relaxed">
                  Find clear answers to common questions about our lovebirds and daily care.
                </p>
              </div>
            </Reveal>

            <div className="space-y-3.5">
              {faqs.map((faq, idx) => (
                <Reveal key={faq.question} delay={idx * 40}>
                  <details className="editorial-faq group bg-white border border-[#E8E3DA] rounded-2xl open:border-[#C86D51]/60 transition-colors duration-200">
                    <summary className="flex items-center justify-between gap-4 cursor-pointer p-5 sm:p-6 font-heading font-semibold text-base sm:text-lg text-[#141C19] select-none">
                      <span>{faq.question}</span>
                      <span className="w-8 h-8 rounded-full bg-[#FAF9F6] border border-[#E8E3DA] flex items-center justify-center shrink-0 text-[#C86D51] group-open:bg-[#C86D51] group-open:text-white group-open:border-[#C86D51] transition-colors duration-200">
                        <FaChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-open:rotate-180" />
                      </span>
                    </summary>
                    <div className="faq-body px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-[#4A5550] leading-relaxed border-t border-[#F3EFE8]">
                      {faq.answer}
                    </div>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Home
