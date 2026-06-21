import { useState, useEffect, useCallback, useRef } from 'react'

interface Slide {
  image: string
  title: string
  subtitle: string
}

const slides: Slide[] = [
  {
    image: 'https://www.belarus.by/nimages/s002333_938404.jpg',
    title: 'Повышение квалификации',
    subtitle: 'Более 50 программ для специалистов энергетической отрасли',
  },
  {
    image: 'https://cdn.britannica.com/09/144209-050-0C4F113B/statue-front-printer-Francysk-Skaryna-Belarusian-Minsk.jpg',
    title: 'Современные технологии',
    subtitle: 'Обучение на новейшем оборудовании и тренажёрах',
  },
  {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWiwh3SuA7C4hLqscY-pLqw51t0o_86qibdJi2kk0xUtFA6L8SGINCW90&s=10',
    title: 'Опытные преподаватели',
    subtitle: 'Занятия ведут действующие специалисты с многолетним стажем',
  },
  {
    image: 'https://34travel.me/media/posts/66fd087d2145d-minsk-2024.jpg',
    title: 'Гибкий график',
    subtitle: 'Очное и дистанционное обучение, удобное расписание',
  },
]

const SWIPE_THRESHOLD = 50

export function Carousel() {
  const [current, setCurrent] = useState(0)
  const touchStartX = useRef(0)
  const timerRef = useRef<number>(undefined)

  const next = useCallback(() => setCurrent((p) => (p + 1) % slides.length), [])
  const prev = useCallback(() => setCurrent((p) => (p - 1 + slides.length) % slides.length), [])

  const restartTimer = useCallback(() => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(next, 5000)
  }, [next])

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

  return (
    <div
      className="relative w-full aspect-2/1 shrink-0 overflow-hidden rounded-card"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {slides.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{
            backgroundImage: `url(${s.image})`,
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

      <div className="absolute bottom-4 right-4 flex gap-3">
        {slides.map((_, i) => (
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
    </div>
  )
}
