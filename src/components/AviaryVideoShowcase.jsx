import { useEffect, useRef, useState } from 'react'
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Feather,
  Sparkles,
  MapPin,
  MessageCircle,
  ExternalLink,
} from 'lucide-react'
import Reveal from './Reveal.jsx'

const POSTER_FALLBACK = new URL('../assets/LoveBirds/Image-2026-05.jpg', import.meta.url).href

function AviaryVideoShowcase() {
  const videoRef = useRef(null)
  const frameRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mq =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null

    const reduced = Boolean(mq?.matches)
    setPrefersReducedMotion(reduced)

    const videoEl = videoRef.current
    if (!videoEl || reduced) return

    const attemptPlay = async () => {
      try {
        await videoEl.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    }

    attemptPlay()

    const handleMotionChange = (e) => {
      setPrefersReducedMotion(e.matches)
      if (e.matches && videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause()
        setIsPlaying(false)
      }
    }

    mq?.addEventListener?.('change', handleMotionChange)
    return () => mq?.removeEventListener?.('change', handleMotionChange)
  }, [])

  const togglePlay = async () => {
    const videoEl = videoRef.current
    if (!videoEl) return

    if (videoEl.paused) {
      try {
        await videoEl.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    } else {
      videoEl.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    const videoEl = videoRef.current
    if (!videoEl) return
    const nextMuted = !isMuted
    videoEl.muted = nextMuted
    setIsMuted(nextMuted)
  }

  const handleFullscreen = () => {
    const target = videoRef.current || frameRef.current
    if (!target) return
    if (target.requestFullscreen) {
      target.requestFullscreen()
    } else if (target.webkitEnterFullscreen) {
      target.webkitEnterFullscreen()
    }
  }

  const highlights = [
    {
      title: 'Developing Plumage',
      description: 'Young lovebirds showing early color & feather progression on a natural wood branch.',
      icon: Feather,
      accent: 'terracotta',
    },
    {
      title: 'Calm Daily Socialization',
      description: 'Relaxed perching, chirping, and close-up observation in a clean aviary setup.',
      icon: Sparkles,
      accent: 'emerald',
    },
    {
      title: 'HK Aviary BD, Dhaka',
      description: 'Bred and cared for in Holan, Samsu Garage, Dhaka.',
      icon: MapPin,
      accent: 'terracotta',
    },
  ]

  return (
    <section
      id="aviary-video-showcase"
      className="bg-[#FAF9F6] border-t border-[#E8E3DA] py-16 md:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Native 9:16 Portrait Video Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div
                ref={frameRef}
                className="w-full max-w-[380px] mx-auto bg-white border border-[#E8E3DA] rounded-3xl p-2.5 sm:p-3 shadow-sm"
              >
                <div className="relative aspect-[9/16] w-full rounded-2xl overflow-hidden bg-[#141C19]">
                  {hasError ? (
                    <div className="relative w-full h-full">
                      <img
                        src={POSTER_FALLBACK}
                        alt="Young lovebirds perched in natural light at HK Aviary BD"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-[#141C19]/55 flex flex-col items-center justify-center p-6 text-center">
                        <p className="font-heading text-base font-semibold text-white mb-2">
                          Video Preview Unavailable
                        </p>
                        <a
                          href="https://www.facebook.com/share/r/1FkdqD9Snx/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-[#C86D51] text-white px-4 py-2 rounded-full text-xs font-semibold hover:bg-[#B05A40] transition-colors"
                        >
                          <span>Watch on Facebook</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <>
                      <video
                        ref={videoRef}
                        src="/videos/video_1.mp4"
                        poster={POSTER_FALLBACK}
                        playsInline
                        loop
                        muted={isMuted}
                        autoPlay={!prefersReducedMotion}
                        preload="metadata"
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onError={() => setHasError(true)}
                        onClick={togglePlay}
                        className="w-full h-full object-cover cursor-pointer"
                        aria-label="Young lovebirds perched on natural wood at HK Aviary BD"
                      />

                      {/* Subtle Bottom Control Bar (no center clutter) */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141C19]/75 via-[#141C19]/25 to-transparent" />

                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={togglePlay}
                            aria-label={isPlaying ? 'Pause video' : 'Play video'}
                            className="w-9 h-9 rounded-full bg-[#141C19]/75 hover:bg-[#141C19] text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                          >
                            {isPlaying ? (
                              <Pause className="w-4 h-4" />
                            ) : (
                              <Play className="w-4 h-4 ml-0.5" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={toggleMute}
                            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-[#141C19]/75 hover:bg-[#141C19] text-white border border-white/20 backdrop-blur-md font-mono text-[11px] font-medium transition-colors cursor-pointer"
                          >
                            {isMuted ? (
                              <>
                                <VolumeX className="w-3.5 h-3.5" />
                                <span>Muted</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5 text-[#C86D51]" />
                                <span>Sound On</span>
                              </>
                            )}
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={handleFullscreen}
                          aria-label="Fullscreen video"
                          className="w-9 h-9 rounded-full bg-[#141C19]/75 hover:bg-[#141C19] text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Fresh Editorial Story & Highlights */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C86D51] font-semibold mb-3">
                  YOUNG LOVEBIRDS · NATURAL PERCH
                </p>

                <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#141C19] tracking-tight leading-[1.12] mb-4">
                  Young Mutation Pairs Growing in Natural Light
                </h2>

                <p className="text-base sm:text-lg text-[#4A5550] leading-relaxed max-w-2xl">
                  Watch our young developing lovebirds—featuring warm golden-headed and soft pale blue-grey mutation plumage—resting comfortably on natural wood perches, chirping calmly, and maturing steadily at HK Aviary BD in Holan, Samsu Garage, Dhaka.
                </p>
              </div>

              {/* 3 Clean Highlight Notes */}
              <div className="space-y-3 pt-1">
                {highlights.map((item) => {
                  const Icon = item.icon
                  const isTerracotta = item.accent === 'terracotta'
                  return (
                    <div
                      key={item.title}
                      className="bg-white border border-[#E8E3DA] rounded-2xl p-4 sm:px-5 sm:py-4 flex items-start gap-3.5"
                    >
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                          isTerracotta
                            ? 'bg-[#C86D51]/12 text-[#C86D51]'
                            : 'bg-[#1E4D3B]/10 text-[#1E4D3B]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-heading text-sm sm:text-base font-bold text-[#141C19]">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4A5550] leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-nowrap items-center gap-2 sm:gap-3.5">
                <a
                  href="https://wa.me/8801737149420"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap bg-[#C86D51] hover:bg-[#B05A40] text-white px-3.5 py-3 sm:px-6 sm:py-3.5 rounded-full font-semibold text-[12.5px] sm:text-base transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href="https://www.facebook.com/share/r/1FkdqD9Snx/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap bg-white border border-[#E8E3DA] hover:border-[#1E4D3B] text-[#141C19] hover:text-[#1E4D3B] px-3.5 py-3 sm:px-6 sm:py-3.5 rounded-full font-semibold text-[12.5px] sm:text-base transition-colors"
                >
                  <span>Visit Facebook Page</span>
                  <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default AviaryVideoShowcase
