import * as React from 'react'
import {
  ChevronLeft,
  ChevronRight,
  X,
  MessageCircle,
  Sparkles,
  MapPin,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export interface AviaryShowcaseItem {
  id: string | number
  name: string
  category: string
  mutation?: string
  scientificName?: string
  status?: string
  plateColor?: string
  image: string
  description: string
  traits?: string[]
  origin?: string
  detailLink?: string
  /** Optional price or availability label for backwards compatibility with ConveyorDish */
  price?: string
  whatsappMessage?: string
}

export type ConveyorDish = AviaryShowcaseItem

export interface AviaryConveyorShowcaseProps {
  items?: AviaryShowcaseItem[]
  dishes?: ConveyorDish[]
  eyebrow?: string
  title?: string
  subtitle?: string
  whatsappNumber?: string
  speed?: number
  onInquire?: (item: AviaryShowcaseItem) => void
  onSaveInquiry?: (item: AviaryShowcaseItem) => void
  className?: string
}

const PLATE_ACCENTS = [
  'border-[#C86D51] bg-[#FAF0EC] text-[#B05A40]',
  'border-[#1E4D3B] bg-[#EEF4F1] text-[#1E4D3B]',
  'border-[#D89B56] bg-[#FBF5EC] text-[#9A6522]',
  'border-[#4A5550] bg-[#F3EFE8] text-[#141C19]',
  'border-[#141C19] bg-[#F2F3F2] text-[#141C19]',
]

export interface DishDialogProps {
  item: AviaryShowcaseItem | null
  open: boolean
  onClose: () => void
  isSaved?: boolean
  onToggleSave?: (item: AviaryShowcaseItem) => void
  whatsappNumber: string
  onInquire?: (item: AviaryShowcaseItem) => void
}

export function DishDialog({
  item,
  open,
  onClose,
  whatsappNumber,
  onInquire,
}: DishDialogProps) {
  React.useEffect(() => {
    if (!open) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open || !item) return null

  const inquiryText = encodeURIComponent(
    item.whatsappMessage ||
      `Assalamu Alaikum HK Aviary BD, I would like to inquire about "${item.name}" (${item.category}) from your aviary showcase.`
  )
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${inquiryText}`

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141C19]/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="conveyor-dialog-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card text-card-foreground border border-border rounded-3xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b border-border px-5 sm:px-7 py-4 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold px-3 py-1 rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B]">
              {item.category}
            </span>
            {(item.status || item.price) && (
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] font-semibold px-3 py-1 rounded-full bg-[#C86D51]/12 text-[#B05A40]">
                {item.status || item.price}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close specimen dialog"
            className="w-9 h-9 rounded-full bg-background border border-border text-foreground hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Circular/Oval Plate Display */}
            <div className="shrink-0">
              <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-[50%] bg-[#F3EFE8] border-2 border-[#C86D51]/60 p-2.5 shadow-sm">
                <div className="w-full h-full rounded-[50%] overflow-hidden border border-border bg-white">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="flex-1 text-center sm:text-left">
              {item.scientificName && (
                <p className="font-mono text-xs italic text-muted-foreground mb-1.5">
                  {item.scientificName}
                </p>
              )}
              <h3
                id="conveyor-dialog-title"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-2.5"
              >
                {item.name}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
                {item.description}
              </p>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span>{item.origin || 'Holan, Samsu Garage, Dhaka'}</span>
              </div>
            </div>
          </div>

          {item.traits && item.traits.length > 0 && (
            <div className="bg-background border border-border rounded-2xl p-4 sm:p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground font-semibold mb-3">
                Lineage &amp; Trait Highlights
              </p>
              <div className="flex flex-wrap gap-2">
                {item.traits.map((trait) => (
                  <span
                    key={trait}
                    className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-full bg-card border border-border text-foreground"
                  >
                    <Sparkles className="w-3 h-3 text-primary" />
                    <span>{trait}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onInquire?.(item)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#1E4D3B] hover:bg-[#163B2D] text-white px-5 py-3 rounded-full font-semibold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export const AviaryShowcaseDialog = DishDialog

export function AviaryConveyorShowcase({
  items,
  dishes,
  eyebrow = 'Interactive Aviary Belt',
  title = 'Lovebird Mutation Conveyor',
  subtitle = 'Drag the belt, hover a specimen plate, or click any lovebird to inspect its lineage and send a WhatsApp inquiry.',
  whatsappNumber = '8801737149420',
  speed = 36,
  onInquire,
  className,
}: AviaryConveyorShowcaseProps) {
  const sourceItems = React.useMemo(
    () => (items && items.length > 0 ? items : dishes || []),
    [items, dishes]
  )

  const trackRef = React.useRef<HTMLDivElement | null>(null)
  const setWidthRef = React.useRef<number>(0)
  const offsetRef = React.useRef<number>(0)
  const isHoveredRef = React.useRef<boolean>(false)
  const isDraggingRef = React.useRef<boolean>(false)
  const dragStartXRef = React.useRef<number>(0)
  const dragStartOffsetRef = React.useRef<number>(0)
  const draggedDistanceRef = React.useRef<number>(0)

  const [selectedItem, setSelectedItem] = React.useState<AviaryShowcaseItem | null>(null)
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  const duplicatedItems = React.useMemo(
    () => (sourceItems.length > 0 ? [...sourceItems, ...sourceItems] : []),
    [sourceItems]
  )

  const normalizeOffset = React.useCallback((nextOffset: number) => {
    const singleSetWidth = setWidthRef.current
    if (!singleSetWidth || singleSetWidth <= 0) return nextOffset
    let wrapped = nextOffset % singleSetWidth
    if (wrapped > 0) wrapped -= singleSetWidth
    return wrapped
  }, [])

  const applyTransform = React.useCallback((nextOffset: number) => {
    offsetRef.current = nextOffset
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${nextOffset}px, 0, 0)`
    }
  }, [])

  React.useEffect(() => {
    const measure = () => {
      if (!trackRef.current || sourceItems.length === 0) return
      setWidthRef.current = trackRef.current.scrollWidth / 2
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [sourceItems.length])

  React.useEffect(() => {
    if (prefersReducedMotion || selectedItem || sourceItems.length === 0) {
      return
    }

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      if (!isHoveredRef.current && !isDraggingRef.current) {
        const next = normalizeOffset(offsetRef.current - speed * dt)
        applyTransform(next)
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [prefersReducedMotion, selectedItem, sourceItems.length, speed, normalizeOffset, applyTransform])

  const stepByPlate = (direction: -1 | 1) => {
    if (sourceItems.length === 0) return
    const nextIdx = (activeIndex + direction + sourceItems.length) % sourceItems.length
    setActiveIndex(nextIdx)

    const approxPlateWidth = 248
    const next = normalizeOffset(offsetRef.current - direction * approxPlateWidth)
    applyTransform(next)
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    isDraggingRef.current = true
    dragStartXRef.current = e.clientX
    dragStartOffsetRef.current = offsetRef.current
    draggedDistanceRef.current = 0
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return
    const delta = e.clientX - dragStartXRef.current
    draggedDistanceRef.current = Math.abs(delta)
    applyTransform(normalizeOffset(dragStartOffsetRef.current + delta))
  }

  const handlePointerEnd = () => {
    isDraggingRef.current = false
  }

  const handlePlateClick = (item: AviaryShowcaseItem, originalIndex: number) => {
    if (draggedDistanceRef.current > 8) return
    setActiveIndex(originalIndex)
    setSelectedItem(item)
  }

  const handleRegionKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      stepByPlate(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      stepByPlate(-1)
    } else if (e.key === 'Enter' && sourceItems[activeIndex]) {
      e.preventDefault()
      setSelectedItem(sourceItems[activeIndex])
    }
  }

  if (sourceItems.length === 0) return null

  return (
    <section
      className={cn(
        'bg-background md:border-y md:border-border py-16 md:py-20 lg:py-24 overflow-hidden',
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Belt Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary font-semibold mb-3">
              {eyebrow}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
              {title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-end md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => stepByPlate(-1)}
              aria-label="Previous lovebird plate"
              className="w-10 h-10 rounded-full bg-card border border-border text-foreground hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => stepByPlate(1)}
              aria-label="Next lovebird plate"
              className="w-10 h-10 rounded-full bg-card border border-border text-foreground hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Conveyor Track Surface */}
        <div
          tabIndex={0}
          onKeyDown={handleRegionKeyDown}
          onMouseEnter={() => {
            isHoveredRef.current = true
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false
            handlePointerEnd()
          }}
          aria-label="HK Aviary BD interactive specimen conveyor belt. Use left and right arrow keys to step, or click a plate for details."
          className="relative rounded-3xl bg-transparent md:bg-card border-0 md:border md:border-border py-8 sm:py-10 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          {/* Subtle Conveyor Rail Lines */}
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-28 bg-muted/65 border-y border-border" />
          <div className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-card to-transparent z-10" />
          <div className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-card to-transparent z-10" />

          <div
            ref={trackRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            className="relative z-[5] flex items-center gap-6 sm:gap-8 px-6 w-max select-none cursor-grab active:cursor-grabbing will-change-transform touch-pan-y"
          >
            {duplicatedItems.map((item, idx) => {
              const originalIndex = idx % sourceItems.length
              const accentClass = PLATE_ACCENTS[originalIndex % PLATE_ACCENTS.length]

              return (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => handlePlateClick(item, originalIndex)}
                  className="group relative flex flex-col items-center w-[210px] sm:w-[228px] shrink-0 text-center focus:outline-none cursor-pointer transition-transform duration-300 hover:-translate-y-2.5"
                >
                  {/* Oval / Circular Ceramic Aviary Plate */}
                  <div
                    className={cn(
                      'relative w-44 h-40 sm:w-48 sm:h-44 rounded-[50%] p-2.5 border-2 shadow-sm transition-all duration-300 group-hover:shadow-md group-hover:scale-[1.03] bg-card',
                      accentClass.split(' ')[0]
                    )}
                  >
                    <div className="w-full h-full rounded-[50%] overflow-hidden border border-border bg-muted">
                      <img
                        src={item.image}
                        alt={item.name}
                        draggable={false}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                    </div>
                  </div>

                  {/* Plate Caption Pill */}
                  <div className="mt-4 px-2 space-y-1.5">
                    <span
                      className={cn(
                        'inline-block font-mono text-[10px] uppercase tracking-[0.11em] font-semibold px-2.5 py-0.5 rounded-full border',
                        accentClass
                      )}
                    >
                      {item.status || item.category}
                    </span>
                    <h3 className="font-heading text-base font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      Click to inspect →
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <DishDialog
        item={selectedItem}
        open={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        whatsappNumber={whatsappNumber}
        onInquire={onInquire}
      />
    </section>
  )
}

export const SushiConveyorMenu = AviaryConveyorShowcase
export default AviaryConveyorShowcase
