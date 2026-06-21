import { Phone, Printer, Mail, Clock, Building2 } from 'lucide-react'
import Logo from '@/assets/logo.svg'
import clsx from 'clsx'

interface FooterProps {
  className?: string
}

export function Footer({ className }: FooterProps) {
  return (
    <footer
      className={clsx(
        'flex shrink-0 items-center gap-8 bg-primary px-10 py-6 text-white/80',
        className,
      )}
    >
      <img className="h-18 w-auto" src={Logo} alt="Минскэнерго" />

      <div className="flex flex-1 flex-wrap gap-x-10 gap-y-2 text-[15px] leading-snug">
        <div className="flex items-center gap-2">
          <Printer size={16} strokeWidth={1.5} className="shrink-0 text-white/50" />
          <span>(+375 17) 215-21-11</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail size={16} strokeWidth={1.5} className="shrink-0 text-white/50" />
          <span>office@minskenergo.by</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone size={16} strokeWidth={1.5} className="shrink-0 text-white/50" />
          <span>(+375 17) 325-02-95</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={16} strokeWidth={1.5} className="shrink-0 text-white/50" />
          <span>Пн, Ср 12:48–17:00 · Пт 12:48–16:00 · Вт, Чт 8:00–12:00</span>
        </div>
      </div>

      <div className="flex items-center gap-2 text-[13px] leading-snug text-white/50">
        <Building2 size={16} strokeWidth={1.5} className="shrink-0" />
        <span className="max-w-[220px]">
          р/с BY55AKBB30120000133550000000 · ОАО «АСБ Беларусбанк» · БИК AKBB BY2X
        </span>
      </div>
    </footer>
  )
}
