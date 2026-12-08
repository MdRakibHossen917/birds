import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal.jsx'

function AllBirds() {
  const allBirds = [
    { name: 'Parrot', emoji: '🦜', description: 'Colorful and intelligent birds known for their ability to mimic sounds.', habitat: 'Tropical regions', diet: 'Seeds, fruits, nuts' },
    { name: 'Eagle', emoji: '🦅', description: 'Majestic birds of prey with incredible vision and hunting skills.', habitat: 'Mountains, forests', diet: 'Small mammals, fish' },
    { name: 'Owl', emoji: '🦉', description: 'Nocturnal birds with exceptional night vision and silent flight.', habitat: 'Forests, grasslands', diet: 'Small rodents, insects' },
    { name: 'Peacock', emoji: '🦚', description: 'Beautiful birds known for their stunning colorful tail feathers.', habitat: 'Forests, grasslands', diet: 'Seeds, insects, plants' },
    { name: 'Flamingo', emoji: '🦩', description: 'Elegant pink birds found in tropical and subtropical regions.', habitat: 'Lakes, lagoons', diet: 'Algae, shrimp, small fish' },
    { name: 'Hummingbird', emoji: '🐦', description: 'Tiny birds with rapid wing beats and ability to hover in place.', habitat: 'Tropical forests', diet: 'Nectar, small insects' },
    { name: 'Penguin', emoji: '🐧', description: 'Flightless birds adapted for life in water with excellent swimming abilities.', habitat: 'Antarctica, coasts', diet: 'Fish, krill, squid' },
    { name: 'Swan', emoji: '🦢', description: 'Graceful waterfowl known for their elegance and long necks.', habitat: 'Lakes, rivers', diet: 'Aquatic plants, small fish' },
    { name: 'Toucan', emoji: '🦜', description: 'Colorful birds with large, vibrant bills found in rainforests.', habitat: 'Tropical rainforests', diet: 'Fruits, insects, eggs' },
    { name: 'Robin', emoji: '🐦', description: 'Small songbirds with distinctive red breasts, common in gardens.', habitat: 'Gardens, woodlands', diet: 'Worms, insects, berries' },
    { name: 'Cardinal', emoji: '🐦', description: 'Bright red songbirds with distinctive crests and beautiful songs.', habitat: 'Woodlands, gardens', diet: 'Seeds, fruits, insects' },
    { name: 'Blue Jay', emoji: '🐦', description: 'Intelligent birds with blue feathers and loud, distinctive calls.', habitat: 'Forests, parks', diet: 'Nuts, seeds, insects' },
    { name: 'Sparrow', emoji: '🐦', description: 'Small, common birds found in urban and rural areas worldwide.', habitat: 'Urban, rural areas', diet: 'Seeds, insects' },
    { name: 'Crow', emoji: '🐦', description: 'Highly intelligent black birds known for problem-solving abilities.', habitat: 'Various habitats', diet: 'Omnivorous' },
    { name: 'Dove', emoji: '🕊️', description: 'Peaceful birds symbolizing peace and love, gentle in nature.', habitat: 'Urban, rural areas', diet: 'Seeds, grains' },
    { name: 'Hawk', emoji: '🦅', description: 'Powerful birds of prey with sharp talons and excellent hunting skills.', habitat: 'Open areas, forests', diet: 'Small birds, mammals' },
    { name: 'Falcon', emoji: '🦅', description: 'Fastest birds in the world, known for incredible speed in flight.', habitat: 'Open areas, cliffs', diet: 'Small birds, rodents' },
    { name: 'Woodpecker', emoji: '🐦', description: 'Birds with strong beaks for drilling into trees to find insects.', habitat: 'Forests, woodlands', diet: 'Insects, tree sap' },
  ]

  return (
    <>
      <Helmet>
        <title>All Birds - HK Aviary BD | Complete Bird Species Collection</title>
        <meta
          name="description"
          content="Explore our complete collection of bird species from around the world. Learn about different birds, their habitats, diets, and characteristics."
        />
        <meta name="keywords" content="all birds, bird species, bird collection, bird database, types of birds" />
      </Helmet>

      <div className="bg-[#FAF9F6] min-h-screen py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C86D51] font-semibold mb-3">
                Avian Directory
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141C19] tracking-tight mb-4">
                All <span className="text-[#C86D51]">Bird Species</span>
              </h1>
              <p className="text-base sm:text-lg text-[#4A5550] leading-relaxed">
                Explore our complete guide to bird species from around the world, including habitats and dietary profiles.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allBirds.map((bird, index) => (
              <Reveal key={bird.name} delay={Math.min(index * 30, 240)}>
                <div className="bg-white rounded-2xl border border-[#E8E3DA] hover:border-[#C86D51]/60 p-6 transition-colors duration-200 h-full flex flex-col">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#F3EFE8] border border-[#E8E3DA] flex items-center justify-center text-3xl shrink-0">
                      {bird.emoji}
                    </div>
                    <h2 className="font-heading text-xl font-bold text-[#141C19]">{bird.name}</h2>
                  </div>

                  <p className="text-sm sm:text-base text-[#4A5550] mb-5 leading-relaxed flex-grow">
                    {bird.description}
                  </p>

                  <div className="pt-4 border-t border-[#E8E3DA] space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#1E4D3B] font-semibold min-w-[74px] mt-0.5">
                        Habitat
                      </span>
                      <span className="text-[#4A5550]">{bird.habitat}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#C86D51] font-semibold min-w-[74px] mt-0.5">
                        Diet
                      </span>
                      <span className="text-[#4A5550]">{bird.diet}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default AllBirds
