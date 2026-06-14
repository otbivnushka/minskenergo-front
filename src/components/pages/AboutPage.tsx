import { useState } from 'react'
import { ScrollText, Users, Activity, Award, ChevronDown } from 'lucide-react'
import { KioskLayout } from '../widgets/KioskLayout'

const sections = [
  { icon: ScrollText, title: 'История', text: 'Учебный центр основан в 1998 году. За более чем 25 лет работы подготовлено свыше 15 000 специалистов для предприятий энергетической отрасли Республики Беларусь.' },
  { icon: Users, title: 'Руководство', text: 'Директор — Иванов Иван Иванович\nЗам. директора по учебной работе — Петрова Анна Сергеевна\nГлавный инженер — Сидоров Павел Викторович' },
  { icon: Activity, title: 'Виды деятельности', text: '• Повышение квалификации руководителей и специалистов\n• Переподготовка кадров\n• Проведение семинаров и тренингов\n• Профессиональное обучение рабочих' },
  { icon: Award, title: 'Достижения', text: '• Сертификат соответствия СТБ ISO 9001-2015\n• Победитель республиканского конкурса «Лучший учебный центр» (2023)\n• Аккредитация Министерства образования РБ' },
]

export function AboutPage() {
  const [open, setOpen] = useState<number>(0)

  return (
    <KioskLayout title="Об организации" backTo="/">
      <div className="flex flex-col gap-3">
        {sections.map((s, i) => {
          const isOpen = open === i
          return (
            <div key={s.title} className="overflow-hidden rounded-[--radius-card] border border-divider">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center gap-4 px-6 py-5 active:bg-[#F0F4FA] transition-colors duration-150"
              >
                <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-primary text-white">
                  <s.icon size={26} strokeWidth={1.8} />
                </div>
                <h2 className="flex-1 text-left text-[28px] font-semibold text-text-heading">{s.title}</h2>
                <ChevronDown
                  size={32}
                  strokeWidth={2}
                  className={`shrink-0 text-text-body transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="overflow-hidden">
                  <p className="whitespace-pre-line border-t border-divider px-6 py-5 text-[22px] leading-relaxed text-text-body">
                    {s.text}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </KioskLayout>
  )
}
