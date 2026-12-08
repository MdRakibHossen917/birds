import { useState } from 'react'
import { Link } from 'react-router'
import { FaFacebook, FaWhatsapp, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="bg-[#111815] text-[#FAF9F6] border-t border-[#222E29]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img
                src="/logo.png"
                alt="HK Aviary BD Logo"
                className="h-10 md:h-11 w-auto object-contain"
              />
              <div>
                <h3 className="font-heading text-xl font-bold text-[#FAF9F6] group-hover:text-[#C86D51] transition-colors">
                  HK Aviary BD
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AA6A0]">
                  Purely Lovebirds
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-[#A8B4AE] max-w-sm">
              Your trusted source for lovebird mutations, ethical aviculture, care guides, and conservation education from Dhaka, Bangladesh.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.facebook.com/profile.php?id=100078258962488"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1B2420] border border-[#2A3731] text-[#D7DFDA] flex items-center justify-center hover:bg-[#C86D51] hover:border-[#C86D51] hover:text-white transition-colors duration-200"
                aria-label="Facebook"
              >
                <FaFacebook className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/8801737149420"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1B2420] border border-[#2A3731] text-[#D7DFDA] flex items-center justify-center hover:bg-[#1E4D3B] hover:border-[#1E4D3B] hover:text-white transition-colors duration-200"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] font-semibold text-[#C86D51] mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="text-[#C5CFC9] hover:text-white transition-colors inline-flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C86D51] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="text-[#C5CFC9] hover:text-white transition-colors inline-flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C86D51] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Blogs</span>
                </Link>
              </li>
              <li>
                <Link to="/award" className="text-[#C5CFC9] hover:text-white transition-colors inline-flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C86D51] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Award</span>
                </Link>
              </li>
              <li>
                <Link to="/about-us" className="text-[#C5CFC9] hover:text-white transition-colors inline-flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C86D51] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>About Us</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] font-semibold text-[#C86D51] mb-5">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-sm text-[#C5CFC9]">
              <li className="flex items-start gap-3">
                <FaEnvelope className="w-4 h-4 mt-0.5 text-[#C86D51] shrink-0" />
                <a
                  href="mailto:hkaviarybd@gmail.com"
                  className="hover:text-white transition-colors break-all"
                >
                  hkaviarybd@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaPhone className="w-4 h-4 mt-0.5 text-[#C86D51] shrink-0" />
                <a
                  href="tel:+8801737149420"
                  className="font-mono hover:text-white transition-colors"
                >
                  01737-149420
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="w-4 h-4 mt-0.5 text-[#C86D51] shrink-0" />
                <span>Holan, Samsu Garage, Dhaka</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] font-semibold text-[#C86D51] mb-5">
              Newsletter
            </h3>
            <p className="text-sm text-[#A8B4AE] leading-relaxed mb-4">
              Subscribe to receive updates on new lovebird mutations and care guides.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (subscribed) setSubscribed(false)
                }}
                placeholder="you@example.com"
                required
                aria-label="Email address for newsletter"
                className="w-full bg-[#1B2420] border border-[#2A3731] text-white placeholder-[#7D8A83] px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-[#C86D51] transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-[#C86D51] text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#B05A40] transition-colors duration-200 cursor-pointer"
              >
                Subscribe
              </button>
              {subscribed && (
                <p className="font-mono text-xs text-[#7DD3AF] pt-1">
                  Thank you for subscribing to HK Aviary BD updates.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="border-t border-[#222E29] mt-12 pt-7">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-[#8F9C95]">
            <p className="text-center sm:text-left">
              &copy; {new Date().getFullYear()} HK Aviary BD. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-5">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookie-policy" className="hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
