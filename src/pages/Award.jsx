import { Helmet } from 'react-helmet-async'
import { useState, useEffect } from 'react'
import { FaTrophy, FaAward, FaCertificate, FaBookOpen, FaLightbulb, FaFeatherAlt, FaCheckCircle } from 'react-icons/fa'
import Reveal from '../components/Reveal.jsx'

function Award() {
  const [yearsCount, setYearsCount] = useState(0)
  const [awardsCount, setAwardsCount] = useState(0)
  const [certificationsCount, setCertificationsCount] = useState(0)

  const awards = [
    {
      id: 1,
      title: 'National Lovebird Championship 2025',
      organization: 'National Bird Championship Association',
      year: '2025',
      description:
        'Achieved excellence in the National Lovebird Championship, showcasing outstanding breeding quality and exceptional bird care standards in competitive aviculture.',
      icon: FaTrophy,
      accent: 'terracotta',
    },
    {
      id: 2,
      title: 'Best Aviary Care Excellence Award 2024',
      organization: 'International Bird Conservation Society',
      year: '2024',
      description:
        'Recognized for outstanding contribution to bird care and conservation practices, setting industry standards for aviary management and bird welfare.',
      icon: FaAward,
      accent: 'emerald',
    },
    {
      id: 3,
      title: 'Excellence in Bird Breeding Certification',
      organization: 'Global Avian Professionals Association',
      year: '2023',
      description:
        'Certified for exceptional breeding programs and maintaining high standards of genetic diversity and bird health across multiple species.',
      icon: FaCertificate,
      accent: 'emerald',
    },
    {
      id: 4,
      title: 'Community Education Achievement Award',
      organization: 'Wildlife Education Foundation',
      year: '2023',
      description:
        'Honored for outstanding educational initiatives that promote bird conservation awareness and responsible pet bird ownership in local communities.',
      icon: FaBookOpen,
      accent: 'terracotta',
    },
    {
      id: 5,
      title: 'Innovation in Aviculture Technology',
      organization: 'Modern Aviculture Association',
      year: '2022',
      description:
        'Recognized for innovative approaches to aviary design, bird monitoring systems, and technology integration in bird care management.',
      icon: FaLightbulb,
      accent: 'emerald',
    },
    {
      id: 6,
      title: 'Species Conservation Excellence',
      organization: 'Endangered Species Protection Council',
      year: '2022',
      description:
        'Awarded for significant contributions to the conservation of endangered bird species through breeding programs and habitat preservation efforts.',
      icon: FaFeatherAlt,
      accent: 'terracotta',
    },
  ]

  const certifications = [
    {
      name: 'Certified Avian Specialist',
      issuer: 'International Association of Avian Professionals',
      year: '2024',
      credential: 'CAS-2024-001',
    },
    {
      name: 'Advanced Bird Breeding Certification',
      issuer: 'Global Aviculture Board',
      year: '2023',
      credential: 'ABBC-2023-045',
    },
    {
      name: 'Avian Veterinary Care Certificate',
      issuer: 'Avian Medicine Institute',
      year: '2023',
      credential: 'AVCC-2023-089',
    },
    {
      name: 'Wildlife Conservation Specialist',
      issuer: 'World Wildlife Conservation Council',
      year: '2022',
      credential: 'WCS-2022-156',
    },
  ]

  useEffect(() => {
    const targetYears = 15
    const targetAwards = awards.length
    const targetCertifications = certifications.length

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      setYearsCount(targetYears)
      setAwardsCount(targetAwards)
      setCertificationsCount(targetCertifications)
      return
    }

    const duration = 1200
    const steps = 40
    const interval = duration / steps
    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setYearsCount(Math.floor(targetYears * progress))
      setAwardsCount(Math.floor(targetAwards * progress))
      setCertificationsCount(Math.floor(targetCertifications * progress))

      if (currentStep >= steps) {
        setYearsCount(targetYears)
        setAwardsCount(targetAwards)
        setCertificationsCount(targetCertifications)
        clearInterval(timer)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [awards.length, certifications.length])

  return (
    <>
      <Helmet>
        <title>Awards &amp; Achievements - HK Aviary BD | Recognitions &amp; Certifications</title>
        <meta
          name="description"
          content="Explore our awards, certifications, and achievements in bird care, conservation, and aviculture excellence. Recognized leaders in avian welfare and education."
        />
        <meta
          name="keywords"
          content="awards, certifications, bird care awards, aviary excellence, avian conservation, bird breeding certification"
        />
      </Helmet>

      <div className="min-h-screen bg-[#FAF9F6]">
        {/* Top Championship Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
          <div className="relative rounded-3xl overflow-hidden border border-[#E8E3DA] bg-[#141C19]">
            <div className="relative h-[380px] sm:h-[460px] lg:h-[540px] w-full">
              <img
                src="https://i.ibb.co.com/NgXMJSzj/532175900-753674787251147-2563688260797249794-n.jpg"
                alt="HK Aviary BD Championship Recognition"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141C19]/85 via-[#141C19]/25 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="max-w-xl">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FAF9F6]/90 bg-[#141C19]/65 backdrop-blur-sm border border-white/15 px-3 py-1 rounded-full mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C86D51]" />
                    HK Aviary BD · Honours &amp; Credentials
                  </span>
                  <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                    Awards &amp; Achievements
                  </h1>
                </div>

                <div className="bg-[#FAF9F6]/95 backdrop-blur-md border border-[#E8E3DA] rounded-2xl px-5 py-3.5 sm:px-6 sm:py-4 self-start sm:self-end shrink-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C86D51] font-semibold mb-0.5">
                    Verified Distinction
                  </p>
                  <p className="font-heading text-sm sm:text-base lg:text-lg font-bold text-[#141C19]">
                    Champion of Excellence in Aviculture
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
          {/* Spotlight Winner Card */}
          <Reveal>
            <div className="bg-white border border-[#E8E3DA] rounded-3xl p-6 sm:p-8 lg:p-10 mb-14 md:mb-20 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#C86D51] via-[#D89B56] to-[#1E4D3B]" />

              <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-12">
                <div className="w-full max-w-[280px] sm:max-w-[320px] shrink-0">
                  <div className="relative bg-[#F3EFE8] p-2.5 rounded-2xl border border-[#E8E3DA]">
                    <img
                      src="https://i.ibb.co.com/Kc43XtLf/513957320-719384884013471-1840928253361452718-n.jpg"
                      alt="Champion - Rare Mutation Category"
                      className="w-full aspect-square rounded-xl object-cover"
                    />
                    <div className="mt-2.5 flex items-center justify-between px-1">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#4A5550]">
                        Bangladesh 2025
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold bg-[#C86D51] text-white px-2.5 py-1 rounded-full">
                        <FaTrophy className="w-3 h-3" />
                        Champion
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] font-semibold bg-[#C86D51]/12 text-[#B05A40] px-3.5 py-1.5 rounded-full mb-4">
                    2025 Champion Spotlight
                  </div>

                  <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#141C19] tracking-tight mb-4">
                    Rare Mutation Category Winner
                  </h2>

                  <p className="text-base sm:text-lg text-[#4A5550] leading-relaxed mb-6 max-w-2xl">
                    By the grace of Allah, I have become the champion in the Rare Mutation category at the Love Bird Championship Bangladesh 2025, organized by the Lovebird Supporters of Bangladesh.
                  </p>

                  <div className="inline-flex items-center gap-2 bg-[#1E4D3B]/10 border border-[#1E4D3B]/20 text-[#1E4D3B] px-4 py-2 rounded-full font-medium text-sm">
                    <FaCheckCircle className="w-4 h-4 shrink-0" />
                    <span>Lovebird Supporters of Bangladesh</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Our Awards & Achievements */}
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-14">
              <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#C86D51] font-semibold mb-3">
                <span>Our Awards &amp; Achievements</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#1E4D3B] text-white">
                  {awards.length} Awards
                </span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141C19] tracking-tight mb-4">
                Recognized Aviculture Excellence
              </h2>
              <p className="text-base sm:text-lg text-[#4A5550] leading-relaxed">
                Recognized excellence in bird care, conservation, and aviculture. Our commitment to quality and innovation has been honored by leading organizations.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 mb-16 md:mb-20">
            {awards.map((award, idx) => {
              const Icon = award.icon
              const isTerracotta = award.accent === 'terracotta'
              return (
                <Reveal key={award.id} delay={idx * 50}>
                  <div className="group bg-white rounded-2xl border border-[#E8E3DA] hover:border-[#C86D51]/60 p-6 sm:p-7 transition-colors duration-300 flex flex-col h-full">
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                          isTerracotta
                            ? 'bg-[#C86D51]/12 text-[#C86D51] border border-[#C86D51]/25'
                            : 'bg-[#1E4D3B]/10 text-[#1E4D3B] border border-[#1E4D3B]/20'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#1E4D3B] bg-[#1E4D3B]/10 px-3 py-1 rounded-full">
                        {award.year}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg sm:text-xl font-bold text-[#141C19] mb-3 group-hover:text-[#C86D51] transition-colors">
                      {award.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-[#4A5550] leading-relaxed mb-5 flex-grow">
                      {award.description}
                    </p>

                    <div className="pt-4 border-t border-[#E8E3DA] font-mono text-[11px] uppercase tracking-[0.08em] text-[#4A5550]">
                      {award.organization}
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>

          {/* Professional Certifications */}
          <Reveal>
            <div className="bg-[#F3EFE8]/80 border border-[#E8E3DA] rounded-3xl p-6 sm:p-10 lg:p-12 mb-14 md:mb-16">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#1E4D3B] font-semibold mb-3">
                  Verified Credentials
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#141C19] tracking-tight mb-3">
                  Professional Certifications
                </h2>
                <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                  Our team maintains the highest professional standards through continuous education and certification.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {certifications.map((cert) => (
                  <div
                    key={cert.credential}
                    className="bg-white border border-[#E8E3DA] hover:border-[#1E4D3B]/60 rounded-2xl p-6 transition-colors duration-200 flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-heading text-lg sm:text-xl font-bold text-[#141C19] mb-1.5">
                          {cert.name}
                        </h3>
                        <p className="text-sm text-[#4A5550]">{cert.issuer}</p>
                      </div>
                      <span className="w-9 h-9 rounded-xl bg-[#1E4D3B]/10 text-[#1E4D3B] flex items-center justify-center shrink-0">
                        <FaCertificate className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="pt-4 border-t border-[#E8E3DA] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs text-[#4A5550]">
                        <span>Credential ID:</span>
                        <span className="font-mono font-medium bg-[#FAF9F6] border border-[#E8E3DA] text-[#141C19] px-2.5 py-1 rounded-md">
                          {cert.credential}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#1E4D3B] bg-[#1E4D3B]/10 px-2.5 py-1 rounded-full">
                        {cert.year}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Summary Metrics Strip */}
          <Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-white border border-[#E8E3DA] rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                <div className="font-heading text-3xl sm:text-4xl font-extrabold text-[#C86D51] tabular-nums mb-1.5">
                  {yearsCount}+
                </div>
                <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#4A5550] font-medium">
                  Years of Excellence
                </div>
              </div>

              <div className="bg-white border border-[#E8E3DA] rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                <div className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1E4D3B] tabular-nums mb-1.5">
                  {awardsCount}
                </div>
                <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#4A5550] font-medium">
                  Awards Received
                </div>
              </div>

              <div className="bg-white border border-[#E8E3DA] rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                <div className="font-heading text-3xl sm:text-4xl font-extrabold text-[#C86D51] tabular-nums mb-1.5">
                  {certificationsCount}
                </div>
                <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#4A5550] font-medium">
                  Certifications
                </div>
              </div>

              <div className="bg-white border border-[#E8E3DA] rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                <div className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1E4D3B] tabular-nums mb-1.5">
                  100%
                </div>
                <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#4A5550] font-medium">
                  Compliance Rate
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  )
}

export default Award
