import { Helmet } from 'react-helmet-async'
import { FaFacebook, FaCheck, FaMapMarkerAlt, FaFeatherAlt, FaUsers } from 'react-icons/fa'
import { useState, useEffect } from 'react'
import Reveal from '../components/Reveal.jsx'

function AboutUs() {
  const [birdSpeciesCount, setBirdSpeciesCount] = useState(0)
  const [activeMembersCount, setActiveMembersCount] = useState(0)
  const [countriesCount, setCountriesCount] = useState(0)
  const [articlesCount, setArticlesCount] = useState(0)

  useEffect(() => {
    const targetBirdSpecies = 225
    const targetActiveMembers = 5000
    const targetCountries = 22
    const targetArticles = 45

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      setBirdSpeciesCount(targetBirdSpecies)
      setActiveMembersCount(targetActiveMembers)
      setCountriesCount(targetCountries)
      setArticlesCount(targetArticles)
      return
    }

    const duration = 1200
    const steps = 40
    const interval = duration / steps
    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setBirdSpeciesCount(Math.floor(targetBirdSpecies * progress))
      setActiveMembersCount(Math.floor(targetActiveMembers * progress))
      setCountriesCount(Math.floor(targetCountries * progress))
      setArticlesCount(Math.floor(targetArticles * progress))

      if (currentStep >= steps) {
        setBirdSpeciesCount(targetBirdSpecies)
        setActiveMembersCount(targetActiveMembers)
        setCountriesCount(targetCountries)
        setArticlesCount(targetArticles)
        clearInterval(timer)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [])

  const whatWeDo = [
    {
      title: 'Species Information',
      description: 'Detailed information about various bird species and lovebird mutations from around the world.',
      accent: 'emerald',
    },
    {
      title: 'Expert Advice',
      description: 'Share practical, experience-backed guidance on bird care, feeding, and aviary housing.',
      accent: 'terracotta',
    },
    {
      title: 'Educational Content',
      description: 'Publish educational articles about avian genetics, behavior, and natural habitats.',
      accent: 'emerald',
    },
    {
      title: 'Conservation Support',
      description: 'Support bird conservation efforts and raise awareness for ethical aviculture.',
      accent: 'terracotta',
    },
  ]

  const ourValues = [
    {
      title: 'Conservation',
      description: 'Protection and conservation of bird species worldwide.',
      accent: 'emerald',
    },
    {
      title: 'Education',
      description: 'Knowledge sharing and continuous learning for keepers and breeders.',
      accent: 'terracotta',
    },
    {
      title: 'Respect',
      description: 'Deep respect for wildlife, avian welfare, and nature.',
      accent: 'emerald',
    },
    {
      title: 'Community',
      description: 'Building a supportive community of bird lovers across Bangladesh and beyond.',
      accent: 'terracotta',
    },
  ]

  const communityBenefits = [
    {
      title: 'Connect with Experts',
      description: 'Learn from experienced breeders and avian specialists.',
      accent: 'emerald',
    },
    {
      title: 'Share Knowledge',
      description: 'Contribute to our educational resources and breeding notes.',
      accent: 'terracotta',
    },
    {
      title: 'Stay Updated',
      description: 'Get the latest news about bird care, shows, and conservation.',
      accent: 'emerald',
    },
    {
      title: 'Support Conservation',
      description: 'Participate in responsible aviculture and conservation initiatives.',
      accent: 'terracotta',
    },
  ]

  return (
    <>
      <Helmet>
        <title>About Us - HK Aviary BD | Our Mission &amp; Values</title>
        <meta
          name="description"
          content="Learn about HK Aviary BD's mission to educate and inspire bird enthusiasts while promoting ethical aviculture and bird conservation."
        />
        <meta name="keywords" content="about HK Aviary BD, bird conservation, bird education, bird community, Humayoun Kabir Hemo" />
      </Helmet>

      <div className="bg-[#FAF9F6] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 space-y-12 md:space-y-16">
          {/* Header */}
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C86D51] font-semibold mb-3">
                Heritage &amp; Stewardship
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141C19] tracking-tight mb-4">
                About HK Aviary BD
              </h1>
              <p className="text-base sm:text-lg text-[#4A5550] leading-relaxed">
                We are passionate about birds and dedicated to sharing trustworthy guidance on bird species, ethical breeding, care, and conservation.
              </p>
            </div>
          </Reveal>

          {/* Our Mission & What We Do */}
          <Reveal>
            <div className="bg-white border border-[#E8E3DA] rounded-3xl p-6 sm:p-10 lg:p-12">
              <div className="max-w-3xl mb-8 md:mb-10">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#1E4D3B] font-semibold mb-3">
                  <FaFeatherAlt className="w-3.5 h-3.5" />
                  <span>Our Mission</span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#141C19] mb-4">
                  Educating Keepers, Protecting Avian Life
                </h2>
                <p className="text-base sm:text-lg text-[#4A5550] leading-relaxed">
                  At HK Aviary BD, our mission is to educate and inspire bird enthusiasts while promoting the protection and well-being of birds worldwide. We believe that through knowledge and community, we can make a lasting impact on bird conservation and responsible aviculture.
                </p>
              </div>

              <div className="bg-[#FAF9F6] border border-[#E8E3DA] rounded-2xl p-6 sm:p-8">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#141C19] mb-6">
                  What We Do
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {whatWeDo.map((item) => (
                    <div key={item.title} className="flex items-start gap-4">
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          item.accent === 'terracotta'
                            ? 'bg-[#C86D51]/12 text-[#C86D51]'
                            : 'bg-[#1E4D3B]/10 text-[#1E4D3B]'
                        }`}
                      >
                        <FaCheck className="w-3.5 h-3.5" />
                      </span>
                      <div>
                        <h4 className="font-heading text-base sm:text-lg font-bold text-[#141C19] mb-1">
                          {item.title}
                        </h4>
                        <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Our Values & Join Our Community */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <Reveal>
              <div className="bg-white border border-[#E8E3DA] rounded-3xl p-6 sm:p-8 h-full">
                <div className="mb-6">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#C86D51] font-semibold mb-2">
                    Core Principles
                  </p>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#141C19]">
                    Our Values
                  </h3>
                </div>
                <ul className="space-y-5">
                  {ourValues.map((val) => (
                    <li key={val.title} className="flex items-start gap-3.5">
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          val.accent === 'terracotta'
                            ? 'bg-[#C86D51]/12 text-[#C86D51]'
                            : 'bg-[#1E4D3B]/10 text-[#1E4D3B]'
                        }`}
                      >
                        <FaCheck className="w-3 h-3" />
                      </span>
                      <div>
                        <h4 className="font-heading text-base sm:text-lg font-bold text-[#141C19] mb-0.5">
                          {val.title}
                        </h4>
                        <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                          {val.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="bg-white border border-[#E8E3DA] rounded-3xl p-6 sm:p-8 h-full">
                <div className="mb-6">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1E4D3B] font-semibold mb-2">
                    Collective Growth
                  </p>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#141C19] mb-3">
                    Join Our Community
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                    Become part of our growing community of bird enthusiasts, breeders, and conservationists. Connect with fellow keepers and share your passion for birds.
                  </p>
                </div>
                <ul className="space-y-5">
                  {communityBenefits.map((benefit) => (
                    <li key={benefit.title} className="flex items-start gap-3.5">
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          benefit.accent === 'terracotta'
                            ? 'bg-[#C86D51]/12 text-[#C86D51]'
                            : 'bg-[#1E4D3B]/10 text-[#1E4D3B]'
                        }`}
                      >
                        <FaCheck className="w-3 h-3" />
                      </span>
                      <div>
                        <h4 className="font-heading text-base sm:text-lg font-bold text-[#141C19] mb-0.5">
                          {benefit.title}
                        </h4>
                        <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Founder Profile */}
          <Reveal>
            <div className="bg-white border border-[#E8E3DA] rounded-3xl p-6 sm:p-10 lg:p-12">
              <div className="text-center max-w-xl mx-auto mb-8 md:mb-10">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C86D51] font-semibold mb-2">
                  Leadership
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#141C19]">
                  Founder
                </h2>
              </div>

              <div className="max-w-5xl mx-auto bg-[#FAF9F6] border border-[#E8E3DA] rounded-2xl p-6 sm:p-8 lg:p-10">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-7 lg:gap-10">
                  <div className="shrink-0">
                    <div className="bg-white p-2 rounded-2xl border border-[#E8E3DA]">
                      <img
                        src="https://i.ibb.co.com/YG4gws5/494153409-9884930344901665-460183963572042607-n.jpg"
                        alt="Humayoun Kabir Hemo - Founder"
                        className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-xl object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] font-semibold bg-[#1E4D3B]/10 text-[#1E4D3B] px-3 py-1 rounded-full mb-3">
                      Founder · HK Aviary BD
                    </div>

                    <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#141C19] mb-2">
                      Humayoun Kabir Hemo
                    </h3>

                    <div className="space-y-1 mb-5">
                      <p className="text-base sm:text-lg font-semibold text-[#C86D51]">
                        Ground Services Assistant · Biman Bangladesh Airlines
                      </p>
                      <p className="inline-flex items-center justify-center md:justify-start gap-1.5 font-mono text-xs sm:text-sm text-[#4A5550]">
                        <FaMapMarkerAlt className="w-3.5 h-3.5 text-[#1E4D3B]" />
                        <span>Dhaka, Bangladesh</span>
                      </p>
                    </div>

                    <div className="border-t border-[#E8E3DA] pt-5">
                      <p className="text-sm sm:text-base lg:text-lg text-[#4A5550] leading-relaxed mb-6">
                        Humayoun Kabir Hemo serves as a Ground Services Assistant at Biman Bangladesh Airlines in Dhaka, Bangladesh. Alongside his aviation career, he is deeply passionate about lovebird breeding and dedicated to producing champion-grade mutations through careful lineage planning and ethical husbandry.
                      </p>

                      <a
                        href="https://www.facebook.com/Hemo057"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#1E4D3B] text-white rounded-full font-semibold text-sm sm:text-base hover:bg-[#163B2D] transition-colors duration-200"
                      >
                        <FaFacebook className="w-4 h-4" />
                        <span>Connect on Facebook</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Our Impact Metrics */}
          <Reveal>
            <div className="bg-white border border-[#E8E3DA] rounded-3xl p-6 sm:p-10">
              <div className="text-center mb-8 sm:mb-10">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#1E4D3B] font-semibold mb-2">
                  By The Numbers
                </p>
                <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#141C19] inline-flex items-center gap-2.5">
                  <FaUsers className="w-6 h-6 text-[#C86D51] hidden sm:inline" />
                  <span>Our Impact</span>
                </h3>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                <div className="bg-[#FAF9F6] border border-[#E8E3DA] rounded-2xl p-5 sm:p-6 text-center">
                  <div className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E4D3B] tabular-nums mb-1.5">
                    {birdSpeciesCount}+
                  </div>
                  <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#4A5550] font-medium">
                    Bird Species
                  </div>
                </div>

                <div className="bg-[#FAF9F6] border border-[#E8E3DA] rounded-2xl p-5 sm:p-6 text-center">
                  <div className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#C86D51] tabular-nums mb-1.5">
                    {activeMembersCount >= 1000
                      ? `${(activeMembersCount / 1000).toFixed(0)}K+`
                      : `${activeMembersCount}+`}
                  </div>
                  <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#4A5550] font-medium">
                    Active Members
                  </div>
                </div>

                <div className="bg-[#FAF9F6] border border-[#E8E3DA] rounded-2xl p-5 sm:p-6 text-center">
                  <div className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E4D3B] tabular-nums mb-1.5">
                    {countriesCount}+
                  </div>
                  <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#4A5550] font-medium">
                    Countries
                  </div>
                </div>

                <div className="bg-[#FAF9F6] border border-[#E8E3DA] rounded-2xl p-5 sm:p-6 text-center">
                  <div className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#C86D51] tabular-nums mb-1.5">
                    {articlesCount}+
                  </div>
                  <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#4A5550] font-medium">
                    Articles
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  )
}

export default AboutUs
