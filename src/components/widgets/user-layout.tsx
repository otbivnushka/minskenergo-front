import { useLayoutEffect, useState } from 'react'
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
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const calc = () => setScale(window.innerWidth / 1080)
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])

  const content = (
    <div className="flex h-full flex-col bg-white">
      <Header />
      <div className="flex flex-col scrollbar-kiosk flex-1 overflow-y-auto px-10 pb-5">
        <div className="flex h-12.5 shrink-0 items-end justify-between gap-4 mb-4">
          {title && <h1 className="text-[44px] font-semibold text-primary">{title}</h1>}
          {backTo !== undefined && <BackButton to={backTo} />}
        </div>
        {children}
      </div>
      <Footer />
    </div>
  )

  return (
    <div className="h-full overflow-y-auto bg-gray-100 scrollbar-none">
      <div
        className="relative overflow-hidden"
        style={{
          width: `${1080 * scale}px`,
          height: `${1920 * scale}px`,
        }}
      >
        <div
          className="absolute top-0 left-0"
          style={{
            width: '1080px',
            height: '1920px',
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {content}
        </div>
      </div>
    </div>
  )
}
