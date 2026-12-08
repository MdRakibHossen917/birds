import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { FaWhatsapp, FaHome, FaBlog, FaTrophy, FaInfoCircle } from 'react-icons/fa'
import { HiMenu, HiX } from 'react-icons/hi'

function Navbar() {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  const isActive = (path) => location.pathname === path

  const navLinks = [
    { path: '/', label: 'Home', icon: FaHome },
    { path: '/blogs', label: 'Blogs', icon: FaBlog },
    { path: '/award', label: 'Award', icon: FaTrophy },
    { path: '/about-us', label: 'About Us', icon: FaInfoCircle },
  ]

  const isTransparentOverHero = isHome && !isScrolled

  return (
    <>
      <nav
        className={`top-0 inset-x-0 z-50 transition-all duration-300 ${
          isHome ? 'fixed' : 'sticky'
        } ${
          isTransparentOverHero
            ? 'bg-transparent border-b border-transparent'
            : 'bg-white/95 backdrop-blur-md border-b border-[#E8E3DA] shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-2.5 md:gap-3 group shrink-0"
            >
              <img
                src="/logo.png"
                alt="HK Aviary BD Logo"
                className="h-9 md:h-11 w-auto object-contain"
              />
              <span className="inline-flex flex-col leading-tight">
                <span className="font-heading text-lg md:text-xl font-bold tracking-tight text-[#141C19] group-hover:text-[#C86D51] transition-colors">
                  HK Aviary BD
                </span>
                <span className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.14em] font-medium text-[#4A5550]">
                  Purely Lovebirds
                </span>
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-4 lg:gap-6">
              <div
                className={`flex items-center gap-6 lg:gap-7 transition-all duration-300 ${
                  isTransparentOverHero
                    ? 'bg-[#FAF9F6]/85 backdrop-blur-md border border-[#E8E3DA]/90 px-5 py-1.5 rounded-full shadow-xs'
                    : ''
                }`}
              >
                {navLinks.map((link) => {
                  const active = isActive(link.path)
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`relative py-1.5 text-sm lg:text-[15px] font-medium whitespace-nowrap transition-colors duration-200 ${
                        active
                          ? 'text-[#C86D51] font-semibold'
                          : 'text-[#4A5550] hover:text-[#141C19]'
                      }`}
                    >
                      {link.label}
                      <span
                        className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#C86D51] transition-transform duration-200 origin-left ${
                          active ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </Link>
                  )
                })}
              </div>

              <a
                href="https://wa.me/8801737149420"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1E4D3B] text-white px-4 lg:px-5 py-2.5 rounded-full font-medium text-sm hover:bg-[#163B2D] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-xs"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            {!isMenuOpen && (
              <button
                onClick={() => setIsMenuOpen(true)}
                className="md:hidden p-2 rounded-lg border border-[#E8E3DA] bg-white/90 backdrop-blur-sm text-[#141C19] hover:border-[#C86D51] hover:text-[#C86D51] focus:outline-none transition-colors"
                aria-label="Open menu"
              >
                <HiMenu className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-[#141C19]/40 backdrop-blur-xs z-[55] md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      <div
        className={`fixed top-0 left-0 h-full w-[82%] max-w-xs bg-[#FAF9F6] border-r border-[#E8E3DA] z-[60] transform transition-transform duration-300 ease-out md:hidden ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="h-16 px-4 border-b border-[#E8E3DA] bg-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="HK Aviary BD Logo"
                className="h-9 w-auto object-contain"
              />
              <span className="inline-flex flex-col leading-tight">
                <span className="font-heading text-lg font-bold tracking-tight text-[#141C19]">
                  HK Aviary BD
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] font-medium text-[#4A5550]">
                  Purely Lovebirds
                </span>
              </span>
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-lg border border-[#E8E3DA] text-[#4A5550] hover:text-[#141C19] transition-colors"
              aria-label="Close menu"
            >
              <HiX className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-1.5">
              {navLinks.map((link) => {
                const IconComponent = link.icon
                const isCurrentPage = isActive(link.path)
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-3.5 px-3.5 py-3 rounded-xl font-medium transition-colors duration-200 ${
                      isCurrentPage
                        ? 'bg-white border border-[#E8E3DA] text-[#C86D51]'
                        : 'text-[#4A5550] hover:bg-white/70 hover:text-[#141C19]'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                        isCurrentPage
                          ? 'bg-[#C86D51]/12 text-[#C86D51]'
                          : 'bg-[#F3EFE8] text-[#1E4D3B]'
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="text-[15px]">{link.label}</span>
                  </Link>
                )
              })}
            </div>
          </nav>

          <div className="p-4 border-t border-[#E8E3DA] bg-white space-y-3">
            <a
              href="https://wa.me/8801737149420"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#1E4D3B] text-white px-4 py-3 rounded-xl font-medium text-sm hover:bg-[#163B2D] transition-colors"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <p className="font-mono text-[11px] uppercase tracking-wider text-center text-[#4A5550]">
              Purely Lovebirds · Dhaka, Bangladesh
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar
