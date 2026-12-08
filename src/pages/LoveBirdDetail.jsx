import { Helmet } from 'react-helmet-async'
import { useParams, Link } from 'react-router'
import { useState, useEffect } from 'react'
import { FaCheck } from 'react-icons/fa'

function LoveBirdDetail() {
  const { id } = useParams()
  const [activeView, setActiveView] = useState('full')

  useEffect(() => {
    setActiveView('full')
  }, [id])

  const loveBirdData = {
    1: {
      name: 'Lovebird - 2025 Champion',
      mainImage: 'https://i.ibb.co.com/mVYj3Jyy/513972978-719384907346802-5886751649123918036-n.jpg',
      specifications: {
        'Common Name': 'Lovebird - 2025 Champion',
        'Scientific Name': 'Agapornis',
        Achievement: 'National Lovebird Championship 2025 Winner',
        Lifespan: '10-15 years',
        Size: '13-17 cm (5-7 inches)',
        Weight: '40-60 grams',
        Colors: 'White Blue, Red Yellow, Green, Peach, and more',
        Temperament: 'Affectionate, Social, Active, Playful',
        Diet: 'Seeds, fruits, vegetables, pellets',
        Habitat: 'Wooded areas and savannas in Africa',
        'Cage Size': 'Minimum 24" x 18" x 18"',
        'Breeding Season': 'Year-round in captivity',
        'Eggs per Clutch': '4-6 eggs',
        'Incubation Period': '21-23 days',
      },
      care: [
        'Provide daily social interaction and playtime',
        'Offer a variety of fresh fruits and vegetables',
        'Ensure cage has multiple perches of different sizes',
        'Provide toys for mental stimulation',
        'Allow daily flight time outside cage',
        'Maintain clean environment and fresh water',
        'Regular health check-ups with avian veterinarian',
      ],
    },
    2: {
      name: 'Upcoming Champion - Title Holder',
      mainImage: new URL('../assets/LoveBirds/41.jpg', import.meta.url).href,
      specifications: {
        'Common Name': 'Upcoming Champion',
        'Scientific Name': 'Agapornis roseicollis',
        Status: 'Title Holder - Ready for Championship',
        Lifespan: '10-15 years',
        Size: '13-17 cm (5-7 inches)',
        Weight: '40-60 grams',
        Colors: 'White & Blue',
        Temperament: 'Gentle, Calm, Affectionate, Social',
        Diet: 'Seeds, fruits, vegetables, pellets',
        Habitat: 'Domesticated, originally from Africa',
        'Cage Size': 'Minimum 24" x 18" x 18"',
        'Breeding Season': 'Year-round in captivity',
        'Eggs per Clutch': '4-6 eggs',
        'Incubation Period': '21-23 days',
      },
      care: [
        'Provide daily social interaction and playtime',
        'Offer a variety of fresh fruits and vegetables',
        'Ensure cage has multiple perches of different sizes',
        'Provide toys for mental stimulation',
        'Allow daily flight time outside cage',
        'Maintain clean environment and fresh water',
        'Regular health check-ups with avian veterinarian',
      ],
    },
    3: {
      name: 'Red Yellow Lovebird',
      mainImage: 'https://i.ibb.co.com/ccymqrw2/523376996-738266118792014-5345568049304194449-n.jpg',
      specifications: {
        'Common Name': 'Red Yellow Lovebird',
        'Scientific Name': 'Agapornis fischeri',
        Lifespan: '10-15 years',
        Size: '13-17 cm (5-7 inches)',
        Weight: '40-60 grams',
        Colors: 'Red & Yellow',
        Temperament: 'Active, Playful, Energetic, Social',
        Diet: 'Seeds, fruits, vegetables, pellets',
        Habitat: 'Domesticated, originally from Africa',
        'Cage Size': 'Minimum 24" x 18" x 18"',
        'Breeding Season': 'Year-round in captivity',
        'Eggs per Clutch': '4-6 eggs',
        'Incubation Period': '21-23 days',
      },
      care: [
        'Provide daily social interaction and playtime',
        'Offer a variety of fresh fruits and vegetables',
        'Ensure cage has multiple perches of different sizes',
        'Provide toys for mental stimulation',
        'Allow daily flight time outside cage',
        'Maintain clean environment and fresh water',
        'Regular health check-ups with avian veterinarian',
      ],
    },
    4: {
      name: 'Opaline Fischer Violet Pied - Exotic Pair',
      mainImage: new URL('../assets/LoveBirds/45.jpg', import.meta.url).href,
      specifications: {
        'Common Name': 'Opaline Fischer Violet Pied',
        'Scientific Name': 'Agapornis fischeri',
        Status: 'Exotic Pair - Stunning Combination',
        Lifespan: '10-15 years',
        Size: '13-17 cm (5-7 inches)',
        Weight: '40-60 grams',
        Colors: 'Green Opaline & Violet Pied Mix',
        Temperament: 'Affectionate, Social, Playful, Bonded',
        Diet: 'Seeds, fruits, vegetables, pellets',
        Habitat: 'Domesticated, originally from Africa',
        'Cage Size': 'Minimum 24" x 18" x 18"',
        'Breeding Season': 'Year-round in captivity',
        'Eggs per Clutch': '4-6 eggs',
        'Incubation Period': '21-23 days',
        'Special Feature': 'Perfect paired combination',
      },
      care: [
        'Provide daily social interaction and playtime',
        'Offer a variety of fresh fruits and vegetables',
        'Ensure cage has multiple perches of different sizes',
        'Provide toys for mental stimulation',
        'Allow daily flight time outside cage',
        'Maintain clean environment and fresh water',
        'Regular health check-ups with avian veterinarian',
        'Monitor pair bonding and compatibility',
      ],
    },
    5: {
      name: 'Quality perblue opaline baby (Mango Head)',
      mainImage: new URL('../assets/LoveBirds/51.jpg', import.meta.url).href,
      specifications: {
        'Common Name': 'Quality perblue opaline baby (Mango Head)',
        'Scientific Name': 'Agapornis',
        Achievement: 'Best in Show - 2025 Champion',
        Lifespan: '10-15 years',
        Size: '13-17 cm (5-7 inches)',
        Weight: '40-60 grams',
        Colors: 'Perblue Opaline with Mango Head',
        Temperament: 'Affectionate, Social, Active, Playful',
        Diet: 'Seeds, fruits, vegetables, pellets',
        Habitat: 'Domesticated, originally from Africa',
        'Cage Size': 'Minimum 24" x 18" x 18"',
        'Breeding Season': 'Year-round in captivity',
        'Eggs per Clutch': '4-6 eggs',
        'Incubation Period': '21-23 days',
        Mutation: 'Perblue Opaline',
        'Special Feature': 'Mango Head coloring',
      },
      care: [
        'Provide daily social interaction and playtime',
        'Offer a variety of fresh fruits and vegetables',
        'Ensure cage has multiple perches of different sizes',
        'Provide toys for mental stimulation',
        'Allow daily flight time outside cage',
        'Maintain clean environment and fresh water',
        'Regular health check-ups with avian veterinarian',
        'Special attention to color-enhancing nutrition for perblue mutation',
      ],
    },
    'lutino-fischer': {
      name: 'Perblue Fisher - Lutino Mutation',
      mainImage: new URL('../assets/LoveBirds/birds3.jpg', import.meta.url).href,
      specifications: {
        'Common Name': 'Perblue Fisher - Lutino',
        'Scientific Name': 'Agapornis fischeri',
        Mutation: 'Lutino (Yellow Mutation)',
        Lifespan: '10-15 years',
        Size: '13-17 cm (5-7 inches)',
        Weight: '40-60 grams',
        Colors: 'Bright Yellow Body with Red Mask',
        Temperament: 'Affectionate, Social, Active, Playful',
        Diet: 'Seeds, fruits, vegetables, pellets',
        Habitat: 'Domesticated, originally from Africa',
        'Cage Size': 'Minimum 24" x 18" x 18"',
        'Breeding Season': 'Year-round in captivity',
        'Eggs per Clutch': '4-6 eggs',
        'Incubation Period': '21-23 days',
        'Eye Ring': 'Bold white eye-ring',
      },
      care: [
        'Provide daily social interaction and playtime',
        'Offer a variety of fresh fruits and vegetables',
        'Ensure cage has multiple perches of different sizes',
        'Provide toys for mental stimulation',
        'Allow daily flight time outside cage',
        'Maintain clean environment and fresh water',
        'Regular health check-ups with avian veterinarian',
        'Color-enhancing nutrition for vibrant plumage',
      ],
    },
    'standard-green': {
      name: 'Green Opaline - Wild Type',
      mainImage: new URL('../assets/LoveBirds/Birds35.jpg', import.meta.url).href,
      specifications: {
        'Common Name': 'Green Opaline Fischer',
        'Scientific Name': 'Agapornis fischeri',
        Type: 'Wild-Type Green',
        Lifespan: '10-15 years',
        Size: '13-17 cm (5-7 inches)',
        Weight: '40-60 grams',
        Colors: 'Vibrant Green with Orange-Red Mask',
        Temperament: 'Active, Social, Energetic, Curious',
        Diet: 'Seeds, fruits, vegetables, pellets',
        Habitat: 'Domesticated, originally from Africa',
        'Cage Size': 'Minimum 24" x 18" x 18"',
        'Breeding Season': 'Year-round in captivity',
        'Eggs per Clutch': '4-6 eggs',
        'Incubation Period': '21-23 days',
        'Eye Ring': 'Classic bold white eye-ring',
      },
      care: [
        'Provide daily social interaction and playtime',
        'Offer a variety of fresh fruits and vegetables',
        'Ensure cage has multiple perches of different sizes',
        'Provide toys for mental stimulation',
        'Allow daily flight time outside cage',
        'Maintain clean environment and fresh water',
        'Regular health check-ups with avian veterinarian',
        'Keep in compatible pairs for best behavior',
      ],
    },
    'parblue-fischer': {
      name: 'Parblue Fischer - Blue Series Mutation',
      mainImage: new URL('../assets/LoveBirds/44.jpg', import.meta.url).href,
      specifications: {
        'Common Name': 'Parblue Fischer',
        'Scientific Name': 'Agapornis fischeri',
        Mutation: 'Parblue (Partial Blue)',
        Lifespan: '10-15 years',
        Size: '13-17 cm (5-7 inches)',
        Weight: '40-60 grams',
        Colors: 'Turquoise/Cobalt Blue with Yellow-Peach Mask',
        Temperament: 'Affectionate, Social, Active, Playful',
        Diet: 'Seeds, fruits, vegetables, pellets',
        Habitat: 'Domesticated, originally from Africa',
        'Cage Size': 'Minimum 24" x 18" x 18"',
        'Breeding Season': 'Year-round in captivity',
        'Eggs per Clutch': '4-6 eggs',
        'Incubation Period': '21-23 days',
        'Eye Ring': 'Prominent bold white eye-ring',
        Badge: 'Exotic Pastel Mutation',
      },
      care: [
        'Provide daily social interaction and playtime',
        'Offer a variety of fresh fruits and vegetables',
        'Ensure cage has multiple perches of different sizes',
        'Provide toys for mental stimulation',
        'Allow daily flight time outside cage',
        'Maintain clean environment and fresh water',
        'Regular health check-ups with avian veterinarian',
        'Support blue-series coloration with proper nutrition',
        'Keep in pairs for optimal social behavior',
      ],
    },
  }

  const bird = loveBirdData[id] || loveBirdData[1]

  const viewOptions = [
    { key: 'full', label: 'Full View', pos: null },
    { key: 'face-head', label: 'Face & Head View', pos: '50% 20%' },
    { key: 'wings-leg', label: 'Wings & Leg View', pos: '40% 60%' },
    { key: 'beak-leg', label: 'Beak & Leg View', pos: '50% 75%' },
  ]

  const activeOption = viewOptions.find((v) => v.key === activeView) || viewOptions[0]

  return (
    <>
      <Helmet>
        <title>{bird.name} Details - HK Aviary BD | Complete Specifications</title>
        <meta
          name="description"
          content={`Complete details, specifications, and care guide for ${bird.name}. View multiple angles and learn everything about these beautiful birds.`}
        />
      </Helmet>

      <div className="bg-[#FAF9F6] min-h-screen py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/lovebirds"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E4D3B] hover:text-[#C86D51] mb-8 transition-colors"
          >
            <span>←</span>
            <span>Back to Lovebirds</span>
          </Link>

          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C86D51] font-semibold mb-3">
              Specimen Dossier
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141C19] tracking-tight">
              {bird.name}
            </h1>
          </div>

          <div className="bg-white border border-[#E8E3DA] rounded-3xl p-4 sm:p-6 lg:p-8 mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#F3EFE8] border border-[#E8E3DA]">
                {activeView === 'full' ? (
                  <img
                    src={bird.mainImage}
                    alt={bird.name}
                    className="w-full h-[380px] sm:h-[480px] lg:h-[580px] object-cover"
                  />
                ) : (
                  <div
                    className="w-full h-[380px] sm:h-[480px] lg:h-[580px]"
                    style={{
                      backgroundImage: `url(${bird.mainImage})`,
                      backgroundSize: '300%',
                      backgroundPosition: activeOption.pos || '50% 20%',
                      backgroundRepeat: 'no-repeat',
                    }}
                  />
                )}
                <div className="absolute top-4 left-4 bg-[#141C19]/85 text-[#FAF9F6] backdrop-blur-sm border border-white/15 px-3.5 py-1.5 rounded-full">
                  <span className="font-mono text-xs font-medium">{activeOption.label}</span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#141C19]">
                    Zoomed Views
                  </h2>
                  {activeView !== 'full' && (
                    <button
                      onClick={() => setActiveView('full')}
                      className="font-mono text-xs text-[#C86D51] hover:underline cursor-pointer"
                    >
                      Reset Full View
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
                  {viewOptions.slice(1).map((view) => {
                    const isSelected = activeView === view.key
                    return (
                      <button
                        key={view.key}
                        type="button"
                        onClick={() => setActiveView(view.key)}
                        className={`text-left rounded-2xl overflow-hidden relative cursor-pointer border transition-all duration-200 ${
                          isSelected
                            ? 'border-[#C86D51] ring-2 ring-[#C86D51]/25'
                            : 'border-[#E8E3DA] hover:border-[#C86D51]/60'
                        }`}
                      >
                        <div
                          className="w-full h-36 sm:h-40 relative"
                          style={{
                            backgroundImage: `url(${bird.mainImage})`,
                            backgroundSize: '300%',
                            backgroundPosition: view.pos,
                            backgroundRepeat: 'no-repeat',
                          }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-t from-[#141C19]/75 via-[#141C19]/15 to-transparent" />
                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                            <span className="font-heading text-sm sm:text-base font-semibold text-white">
                              {view.label}
                            </span>
                            {isSelected && (
                              <span className="font-mono text-[10px] uppercase tracking-wider bg-[#C86D51] text-white px-2 py-0.5 rounded-full">
                                Active
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-8">
            <div className="bg-white border border-[#E8E3DA] rounded-3xl p-6 sm:p-8">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#141C19] mb-6">
                Specifications
              </h2>
              <div className="divide-y divide-[#E8E3DA]">
                {Object.entries(bird.specifications).map(([key, value]) => (
                  <div key={key} className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#4A5550]">
                      {key}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-[#141C19] sm:text-right">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#E8E3DA] rounded-3xl p-6 sm:p-8">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#141C19] mb-6">
                Care Guide
              </h2>
              <ul className="space-y-4">
                {bird.care.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B] flex items-center justify-center shrink-0 mt-0.5">
                      <FaCheck className="w-3 h-3" />
                    </span>
                    <span className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[#F3EFE8] border border-[#E8E3DA] rounded-3xl p-6 sm:p-10">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#141C19] mb-6 text-center">
              Additional Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div>
                <h3 className="font-heading text-xl font-bold text-[#141C19] mb-2.5">
                  About Lovebirds
                </h3>
                <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                  Lovebirds are small, social parrots native to Africa. They are known for their affectionate behavior and strong pair bonds. These intelligent birds require social interaction and mental stimulation to thrive, and come in varied color mutations including white-blue, red-yellow, green, and peach-faced varieties.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-[#141C19] mb-2.5">
                  Why Choose Lovebirds?
                </h3>
                <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                  Lovebirds make excellent companions due to their playful nature and ability to bond closely with their owners. They are relatively easy to care for and require less space than larger parrots, making their vibrant plumage and active personalities a joy to experience daily.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default LoveBirdDetail
