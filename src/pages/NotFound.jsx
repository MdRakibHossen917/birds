import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'
import { FaHome, FaEnvelope } from 'react-icons/fa'

function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 - Page Not Found | HK Aviary BD</title>
        <meta name="description" content="The page you are looking for could not be found." />
      </Helmet>

      <div className="bg-[#FAF9F6] min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-xl w-full text-center bg-white border border-[#E8E3DA] rounded-3xl p-8 sm:p-12">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C86D51] font-semibold mb-4">
            Error 404
          </p>

          <h1 className="font-heading text-7xl sm:text-8xl font-extrabold text-[#141C19] tracking-tight leading-none mb-6">
            404
          </h1>

          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#141C19] mb-3">
            Page not found
          </h2>
          <p className="text-base text-[#4A5550] max-w-md mx-auto leading-relaxed mb-8">
            The page you are looking for does not exist or has been moved. Let&apos;s guide you back to the aviary.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center mb-10">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C86D51] text-white font-semibold rounded-full hover:bg-[#B05A40] transition-colors w-full sm:w-auto"
            >
              <FaHome className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>

            <Link
              to="/about-us"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FAF9F6] text-[#141C19] font-semibold rounded-full border border-[#E8E3DA] hover:border-[#1E4D3B] hover:text-[#1E4D3B] transition-colors w-full sm:w-auto"
            >
              <FaEnvelope className="w-4 h-4" />
              <span>About HK Aviary BD</span>
            </Link>
          </div>

          <div className="pt-6 border-t border-[#E8E3DA]">
            <p className="font-mono text-xs uppercase tracking-wider text-[#4A5550] mb-3">
              Popular Pages
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
              <Link to="/lovebirds" className="text-[#1E4D3B] hover:text-[#C86D51] font-medium transition-colors">
                Lovebirds
              </Link>
              <Link to="/blogs" className="text-[#1E4D3B] hover:text-[#C86D51] font-medium transition-colors">
                Blogs
              </Link>
              <Link to="/award" className="text-[#1E4D3B] hover:text-[#C86D51] font-medium transition-colors">
                Awards
              </Link>
              <Link to="/about-us" className="text-[#1E4D3B] hover:text-[#C86D51] font-medium transition-colors">
                About Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default NotFound
