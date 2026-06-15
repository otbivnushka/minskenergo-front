import type { ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { BackButton } from '../ui/BackButton'
import { useIdleTimeout } from '../../hooks/useIdleTimeout'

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
      <div className="flex h-12.5 mb-6 shrink-0 items-end justify-between gap-4 px-10">
        {title && (
          <h1 className="leading-tight text-[44px] font-semibold text-text-heading">{title}</h1>
        )}
        {backTo !== undefined && (
          <div className="">
            <BackButton to={backTo} />
          </div>
        )}
      </div>
      <div className="scrollbar-kiosk flex-1 overflow-y-auto px-10 py-5">{children}</div>
      <Footer />
    </div>
  )
}
