import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, ArrowRight, BookOpen } from "lucide-react";

interface HeroVideoShowcaseProps {
  videoSrc?: string;
  posterSrc?: string;
  onExploreSpecies?: () => void;
  onReadBlogs?: () => void;
}

export const HeroVideoShowcase: React.FC<HeroVideoShowcaseProps> = ({
  videoSrc = "/videos/video_1.mp4",
  posterSrc,
  onExploreSpecies,
  onReadBlogs,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mobileVideoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const targets = [videoRef.current, mobileVideoRef.current].filter(
      Boolean
    ) as HTMLVideoElement[];

    if (targets.length === 0) return;

    if (prefersReducedMotion) {
      targets.forEach((v) => v.pause());
      setIsPlaying(false);
    } else {
      targets.forEach((v) => {
        v.muted = true;
        v.play().catch(() => {
          setIsPlaying(false);
        });
      });
    }
  }, [videoSrc]);

  const getActiveVideos = () =>
    [videoRef.current, mobileVideoRef.current].filter(
      (v): v is HTMLVideoElement => Boolean(v && v.offsetParent !== null)
    );

  const togglePlay = () => {
    const active = getActiveVideos();
    if (active.length === 0) return;
    const shouldPlay = active[0].paused;
    active.forEach((v) => {
      if (shouldPlay) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
    setIsPlaying(shouldPlay);
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    [videoRef.current, mobileVideoRef.current].forEach((v) => {
      if (v) v.muted = nextMuted;
    });
    setIsMuted(nextMuted);
  };

  const chevronClip = "polygon(38% 0%, 100% 0%, 100% 100%, 40% 100%, 0% 52%)";

  return (
    <section
      aria-label="HK Aviary BD Hero"
      className="relative w-full overflow-hidden bg-[#FAF9F6] text-[#141C19] pt-16 md:pt-20 lg:pt-0 lg:flex lg:min-h-screen lg:items-center"
    >
      {/* Desktop Full-Height Geometric Chevron Video Panel (extends under fixed transparent navbar) */}
      <div
        className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%] xl:w-[58%]"
        aria-hidden="false"
      >
        {/* Subtle Offset Architectural Backing Wedge */}
        <div
          className="absolute inset-0 -translate-x-5 bg-[#EFE9DF]"
          style={{ clipPath: chevronClip }}
        />

        {/* Secondary Terracotta-to-Emerald Accent Rim */}
        <div
          className="absolute inset-0 -translate-x-1.5 bg-gradient-to-b from-[#C86D51] via-[#E8E3DA] to-[#1E4D3B]"
          style={{ clipPath: chevronClip }}
        />

        {/* Main Clipped Video Surface */}
        <div
          className="pointer-events-auto relative h-full w-full overflow-hidden bg-[#141C19]"
          style={{ clipPath: chevronClip }}
        >
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            loop
            muted={isMuted}
            playsInline
            autoPlay
            className="h-full w-full object-cover object-center"
          />

          {/* Subtle Top & Bottom Gradient Scrim */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141C19]/65 via-transparent to-[#141C19]/20" />

          {/* Crisp SVG Border Tracing the Chevron Edge */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="heroChevronStroke" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#C86D51" />
                <stop offset="52%" stopColor="#FAF9F6" />
                <stop offset="100%" stopColor="#1E4D3B" />
              </linearGradient>
            </defs>
            <polyline
              points="38,0 0,52 40,100"
              fill="none"
              stroke="url(#heroChevronStroke)"
              strokeWidth="0.65"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Bottom-Right Floating Video Controls & Badge */}
          <div className="absolute bottom-6 right-6 z-10 flex items-center gap-2.5">
            <span className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#141C19]/65 px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-[#FAF9F6] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C86D51]" />
              Aviary Motion Preview
            </span>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#141C19]/70 text-white backdrop-blur-md transition hover:bg-[#141C19]"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 translate-x-[0.5px]" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-[#141C19]/70 px-3.5 font-mono text-[11px] font-medium text-white backdrop-blur-md transition hover:bg-[#141C19]"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" />
                  <span>Muted</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#C86D51]" />
                  <span>Sound On</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Foreground Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-10 lg:pt-24 lg:pb-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Editorial Copy & CTAs */}
          <div className="flex flex-col items-start lg:col-span-5 xl:col-span-5 lg:pr-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8E3DA] bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#1E4D3B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1E4D3B]" />
              HK Aviary BD · Dhaka
            </span>

            <h1 className="mt-5 font-sans text-4xl font-bold tracking-tight text-[#141C19] sm:text-5xl xl:text-[3.35rem] xl:leading-[1.08]">
              Bird Care,{" "}
              <span className="text-[#C86D51]">Bird Species</span> &amp;
              Conservation Guide
            </h1>

            <p className="mt-4 max-w-md text-base leading-relaxed text-[#4A5550] sm:text-lg">
              Explore bird species, expert bird care tips, and learn how to
              protect birds and nature through ethical aviculture.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-nowrap items-center gap-2.5 sm:gap-3.5">
              <button
                type="button"
                onClick={onExploreSpecies}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-full bg-[#C86D51] px-4 py-3 text-[13px] font-semibold text-white transition hover:bg-[#B45D42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86D51] sm:px-6 sm:py-3.5 sm:text-sm"
              >
                Explore Species
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onReadBlogs}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-full border border-[#E8E3DA] bg-white px-4 py-3 text-[13px] font-semibold text-[#141C19] transition hover:border-[#1E4D3B] hover:text-[#1E4D3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141C19] sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#4A5550] sm:h-4 sm:w-4" aria-hidden="true" />
                Read our Blogs
              </button>
            </div>

            {/* Subtle Metadata Row (hidden on mobile/tablet) */}
            <div className="mt-8 hidden lg:flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E8E3DA] pt-5 font-mono text-xs text-[#4A5550]">
              <span>
                <strong className="font-semibold text-[#141C19]">2025</strong>{" "}
                Rare Mutation Champion
              </span>
              <span>Agapornis Selective Breeding</span>
            </div>
          </div>

          {/* Mobile & Tablet Video Card (< lg) */}
          <div className="flex justify-center lg:hidden">
            <div className="w-full max-w-[340px] rounded-3xl border border-[#E8E3DA] bg-white p-2.5 sm:p-3">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border-2 border-[#C86D51]/40 bg-[#141C19]">
                <video
                  ref={mobileVideoRef}
                  src={videoSrc}
                  poster={posterSrc}
                  loop
                  muted={isMuted}
                  playsInline
                  autoPlay
                  className="h-full w-full object-contain"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />

                <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/75"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4 translate-x-[0.5px]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 font-mono text-[11px] font-medium text-white backdrop-blur-sm transition hover:bg-black/75"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5" />
                        <span>Muted</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-[#C86D51]" />
                        <span>Sound On</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 px-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#C86D51]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C86D51]" />
                  Aviary Motion Preview
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroVideoShowcase;
