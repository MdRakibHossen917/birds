import { useNavigate } from 'react-router'
import HeroVideoShowcase from './HeroVideoShowcase.tsx'

const HERO_POSTER = new URL('../assets/LoveBirds/Image-2026-05.jpg', import.meta.url).href

function Header() {
  const navigate = useNavigate()

  return (
    <HeroVideoShowcase
      videoSrc="/videos/video_1.mp4"
      posterSrc={HERO_POSTER}
      onExploreSpecies={() => navigate('/lovebirds')}
      onReadBlogs={() => navigate('/blogs')}
    />
  )
}

export default Header
