import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Slide {
  image: string
  title: string
  subtitle: string
}

const slides: Slide[] = [
  {
    image: 'linear-gradient(135deg, #1E4273 0%, #2A5A9E 50%, #4A90D9 100%)',
    title: 'Повышение квалификации',
    subtitle: 'Более 50 программ для специалистов энергетической отрасли',
  },
  {
    image: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 50%, #66BB6A 100%)',
    title: 'Современные технологии',
    subtitle: 'Обучение на новейшем оборудовании и тренажёрах',
  },
  {
    image: 'linear-gradient(135deg, #4A148C 0%, #7B1FA2 50%, #AB47BC 100%)',
    title: 'Опытные преподаватели',
    subtitle: 'Занятия ведут действующие специалисты с многолетним стажем',
  },
  {
    image: 'linear-gradient(135deg, #E65100 0%, #EF6C00 50%, #FF9800 100%)',
    title: 'Гибкий график',
    subtitle: 'Очное и дистанционное обучение, удобное расписание',
  },
]

export function Carousel() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => setCurrent((p) => (p + 1) % slides.length), [])
  const prev = useCallback(() => setCurrent((p) => (p - 1 + slides.length) % slides.length), [])

  useEffect(() => {
    const t = setInterval(next, 5000)
    return () => clearInterval(t)
  }, [next])

  const s = slides[current]

  return (
    <div className="relative h-125 w-full shrink-0 overflow-hidden rounded-card">
      <div
        className="h-full w-full transition-all duration-700 ease-in-out"
        style={{ background: s.image }}
      >
        <div className="flex h-full w-full flex-col justify-end bg-linear-to-t from-black/70 via-black/30 to-transparent p-10">
          <div className="text-[36px] font-bold leading-tight text-white">{s.title}</div>
          <div className="mt-2 text-[22px] leading-snug text-white/80">{s.subtitle}</div>
        </div>
      </div>

      <button
        type="button"
        onClick={prev}
        className="absolute left-4 top-1/2 flex h-12.5 w-12.5 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white active:bg-black/50 transition-colors"
      >
        <ChevronLeft size={30} strokeWidth={2} />
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-4 top-1/2 flex h-12.5 w-12.5 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white active:bg-black/50 transition-colors"
      >
        <ChevronRight size={30} strokeWidth={2} />
      </button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            className={`h-3 rounded-full transition-all duration-300 ${
              i === current ? 'w-8 bg-white' : 'w-3 bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
