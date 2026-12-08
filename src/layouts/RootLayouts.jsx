import { Outlet, useLocation } from 'react-router'
import { useEffect } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { FaWhatsapp } from 'react-icons/fa'

function RootLayouts() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141C19] flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />

      <div className="fixed bottom-5 right-4 z-40 md:hidden animate-pulse-ring rounded-full">
        <a
          href="https://wa.me/8801737149420"
          target="_blank"
          rel="noopener noreferrer"
          className="w-13 h-13 bg-[#1E4D3B] text-white rounded-full flex items-center justify-center border border-white/20 shadow-lg hover:bg-[#163B2D] transition-colors duration-200"
          aria-label="Contact on WhatsApp"
        >
          <FaWhatsapp className="w-6 h-6" />
        </a>
      </div>
    </div>
  )
}

export default RootLayouts
