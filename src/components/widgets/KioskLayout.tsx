import type { ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { BackButton } from '../ui/BackButton'
import { useIdleTimeout } from '../../hooks/useIdleTimeout'

interface Props {
  title?: string
  backTo?: string
  noPadding?: boolean
  children: ReactNode
}

export function KioskLayout({ title, backTo, noPadding, children }: Props) {
  useIdleTimeout()

  return (
    <div className="flex h-full flex-col bg-white">
      <Header />
      <div className="flex h-[50px] shrink-0 items-center gap-4 border-b border-divider px-[35px]">
        {backTo !== undefined && (
          <div className="-ml-[10px]">
            <BackButton to={backTo} />
          </div>
        )}
        {title && (
          <h1 className="text-[36px] font-semibold text-text-heading">{title}</h1>
        )}
      </div>
      <div className={`scrollbar-kiosk flex-1 overflow-y-auto px-10`}>
        {children}
      </div>
      <Footer />
    </div>
  )
}
