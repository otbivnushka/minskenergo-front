import { useState } from 'react'
import { Phone, Mail, Clock, X, type LucideIcon } from 'lucide-react'
import Logo from '@/assets/logo-rect.svg'
import QRCode from '@/assets/qr-code.svg'
import clsx from 'clsx'

interface FooterProps {
  className?: string
}

export function Footer({ className }: FooterProps) {
  const [showQr, setShowQr] = useState(false)

  return (
    <>
      <footer
        className={clsx(
          'flex shrink-0 items-center gap-8 bg-primary px-10 py-6 text-white/80',
          className,
        )}
      >
        <img className="h-18 w-auto" src={Logo} alt="Минскэнерго" />

        <div className="flex flex-1 flex-wrap gap-x-10 gap-y-2 text-[15px] leading-snug">
          <FooterInfo icon={Mail} text="office@minskenergo.by" />
          <FooterInfo icon={Phone} text="(+375 17) 325-02-95" />
          <FooterInfo icon={Clock} text="Пн, Ср 12:48–17:00 · Пт 12:48–16:00 · Вт, Чт 8:00–12:00" />
        </div>

        <div className="flex items-center gap-2 text-[13px] leading-snug text-white/50">
          <button type="button" onClick={() => setShowQr(true)} className="cursor-pointer border p-3 rounded-4xl">
            <span className="text-xl font-semibold">Показать QR-код</span>
          </button>
        </div>
      </footer>

      {showQr && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
          onClick={() => setShowQr(false)}
        >
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setShowQr(false)}
              className="absolute -top-10 -right-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg"
            >
              <X size={22} className="text-gray-700" />
            </button>
            <img src={QRCode} alt="QR-код Минскэнерго" className="max-h-[180vh] max-w-[180vw] rounded-card" />
          </div>
        </div>
      )}
    </>
  )
}

interface FooterInfoProps {
  icon: LucideIcon
  text: string
}

const FooterInfo: React.FC<FooterInfoProps> = ({ icon: Icon, text }) => {
  return (
    <div className="flex items-center gap-2">
      <Icon size={16} strokeWidth={1.5} className="shrink-0 text-white/50" />
      <span>{text}</span>
    </div>
  )
}

export { FooterInfo }
