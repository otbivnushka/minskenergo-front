import type { ReactNode } from 'react'
import { Header, Footer } from '@/components/shared/'
import { BackButton } from '@/components/ui/'
import { useIdleTimeout } from '@/hooks/useIdleTimeout'

interface Props {
  title?: string
  backTo?: string
  children: ReactNode
}

export function KioskLayout({ title, backTo, children }: Props) {
  useIdleTimeout()

  return (
    <div className="flex h-full flex-col bg-white">
      <Header />

      <div className=" flex flex-col scrollbar-kiosk flex-1 overflow-y-auto px-10 pb-5">
        <div className="flex h-12.5 shrink-0 items-end justify-between gap-4 mb-4">
          {title && <h1 className="text-[44px] font-semibold text-primary">{title}</h1>}
          {backTo !== undefined && (
            <div className="">
              <BackButton to={backTo} />
            </div>
          )}
        </div>
        {children}
      </div>
      <Footer className="[@media(max-height:1000px)]:hidden!" />
    </div>
  )
}
