import { useState } from 'react'
import { ScrollText, Users, Activity, Award, ChevronDown } from 'lucide-react'
import { clsx } from 'clsx'
import { KioskLayout } from '../widgets/KioskLayout'
import { useAboutSections } from '../../hooks/queries/useAboutSections'
import { LoadingSpinner } from '../ui/LoadingSpinner'
import { ErrorState } from '../ui/ErrorState'

const iconMap: Record<string, typeof ScrollText> = {
  ScrollText, Users, Activity, Award,
}

export function AboutPage() {
  const { data: sections, isPending, error, refetch } = useAboutSections()
  const [open, setOpen] = useState<number | null>(null)

  if (isPending) return <KioskLayout title="Об организации" backTo="/"><LoadingSpinner /></KioskLayout>
  if (error) return <KioskLayout title="Об организации" backTo="/"><ErrorState onRetry={() => refetch()} /></KioskLayout>

  return (
    <KioskLayout title="Об организации" backTo="/">
      <div className="flex flex-col gap-3">
        {sections?.map((s, i) => {
          const isOpen = open === i
          const Icon = iconMap[s.icon] ?? ScrollText
          return (
            <div key={s.id} className="overflow-hidden rounded-[--radius-card] border border-divider last:border-b-0">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center gap-4 px-6 py-5 active:bg-[#F0F4FA] transition-colors duration-150"
              >
                <div className="flex h-12.5 w-12.5 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                  <Icon size={26} strokeWidth={1.8} />
                </div>
                <h2 className="flex-1 text-left text-[28px] font-semibold text-text-heading">{s.title}</h2>
                <ChevronDown
                  size={32}
                  strokeWidth={2}
                  className={clsx('shrink-0 text-text-body transition-transform duration-300', isOpen && 'rotate-180')}
                />
              </button>
              <div
                className={clsx(
                  'grid transition-all duration-300 ease-in-out',
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                )}
              >
                <div className="overflow-hidden">
                  <div
                    dangerouslySetInnerHTML={{ __html: s.content }}
                    className="scrollbar-kiosk max-h-[400px] overflow-y-auto border-t border-divider p-6 text-[22px] leading-relaxed text-text-body"
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </KioskLayout>
  )
}
