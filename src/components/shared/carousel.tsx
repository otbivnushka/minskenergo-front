import { useState, useEffect, useCallback, useRef } from 'react'
import { useSlides } from '../../hooks/queries/useSlides'
import { getCarouselImageLink } from '@/utils/getImageLink'

const SWIPE_THRESHOLD = 50

export function Carousel() {
  const { data: slides } = useSlides()
  const [current, setCurrent] = useState(0)
  const touchStartX = useRef(0)
  const timerRef = useRef<number>(undefined)
  const len = slides?.length ?? 0

  const next = useCallback(() => setCurrent((p) => (p + 1) % (len || 1)), [len])
  const prev = useCallback(() => setCurrent((p) => (p - 1 + (len || 1)) % (len || 1)), [len])

  const restartTimer = useCallback(() => {
    clearInterval(timerRef.current)
    if (len > 1) timerRef.current = setInterval(next, 5000)
  }, [next, len])

  useEffect(() => {
    restartTimer()
    return () => clearInterval(timerRef.current)
  }, [restartTimer])

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }, [])

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const dx = e.changedTouches[0].clientX - touchStartX.current
      if (dx > SWIPE_THRESHOLD) { prev(); restartTimer() }
      else if (dx < -SWIPE_THRESHOLD) { next(); restartTimer() }
    },
    [next, prev, restartTimer],
  )

  const handleDotClick = useCallback(
    (i: number) => {
      setCurrent(i)
      restartTimer()
    },
    [restartTimer],
  )

  if (!len) return null

  return (
    <div
      className="relative w-full aspect-2/1 shrink-0 overflow-hidden rounded-card"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {slides!.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{
            backgroundImage: `url(${getCarouselImageLink(s.image?.filename)})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: i === current ? 1 : 0,
          }}
        >
          <div className="flex h-full w-full flex-col justify-end bg-linear-to-t from-black/70 via-black/30 to-transparent p-10">
            <div className="text-[36px] font-bold leading-tight text-white">{s.title}</div>
            <div className="mt-2 text-[22px] leading-snug text-white/80">{s.subtitle}</div>
          </div>
        </div>
      ))}

      {len > 1 && (
        <div className="absolute bottom-4 right-4 flex gap-3">
          {slides!.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleDotClick(i)}
              className={`h-3 rounded-full transition-all duration-300 ${
                i === current ? 'w-8 bg-white' : 'w-3 bg-white/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
