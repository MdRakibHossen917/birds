import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router'
import Reveal from '../components/Reveal.jsx'

function LoveBirds() {
  const loveBirds = [
    {
      id: 1,
      name: 'Lovebird',
      mainImage: 'https://i.ibb.co.com/rVc1CPT/481908573-637099218908705-4380355355270839962-n.jpg',
      detailPage: '/lovebird/1',
      color: 'Various Colors',
      description: 'Beautiful and affectionate lovebirds perfect for companionship',
    },
    {
      id: 2,
      name: 'White Blue Parrot',
      mainImage: 'https://i.ibb.co.com/nM5bDmMp/541736819-771776712107621-4979564611869472147-n.jpg',
      detailPage: '/lovebird/2',
      color: 'White & Blue',
      description: 'Stunning white and blue color variation of lovebirds',
    },
    {
      id: 3,
      name: 'Red Yellow Lovebird',
      mainImage: 'https://i.ibb.co.com/ccymqrw2/523376996-738266118792014-5345568049304194449-n.jpg',
      detailPage: '/lovebird/3',
      color: 'Red & Yellow',
      description: 'Vibrant red and yellow colored lovebirds with beautiful plumage',
    },
    {
      id: 4,
      name: 'Baby Lovebirds',
      mainImage: 'https://i.ibb.co.com/zHZTCH50/484897377-642552788363348-5330246655922834583-n.jpg',
      detailPage: '/lovebird/4',
      color: 'Mixed Colors',
      description: 'Adorable baby lovebirds ready for new homes',
    },
  ]

  return (
    <>
      <Helmet>
        <title>Lovebirds - HK Aviary BD | Beautiful Companion Birds</title>
        <meta
          name="description"
          content="Explore our collection of beautiful lovebirds. Find detailed information, images, and specifications for different lovebird varieties."
        />
        <meta name="keywords" content="lovebirds, pet birds, companion birds, bird species, bird details" />
      </Helmet>

      <div className="bg-[#FAF9F6] min-h-screen py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C86D51] font-semibold mb-3">
                Agapornis Collection
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141C19] tracking-tight mb-4">
                Lovebirds
              </h1>
              <p className="text-base sm:text-lg text-[#4A5550] leading-relaxed">
                Discover our collection of lovebirds with detailed specifications, plumage traits, and multiple angle views.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
            {loveBirds.map((bird, idx) => (
              <Reveal key={bird.id} delay={idx * 60}>
                <Link
                  to={bird.detailPage}
                  className="group bg-white rounded-2xl border border-[#E8E3DA] hover:border-[#C86D51]/70 transition-colors duration-300 overflow-hidden flex flex-col h-full"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F3EFE8]">
                    <img
                      src={bird.mainImage}
                      alt={bird.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] font-semibold px-2.5 py-1 rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B] self-start mb-3">
                      {bird.color}
                    </span>
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#141C19] mb-2 group-hover:text-[#C86D51] transition-colors">
                      {bird.name}
                    </h2>
                    <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed mb-5 line-clamp-2 flex-grow">
                      {bird.description}
                    </p>
                    <div className="pt-4 border-t border-[#E8E3DA] flex items-center justify-between text-sm font-semibold text-[#141C19] group-hover:text-[#C86D51] transition-colors">
                      <span>View Details</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default LoveBirds
