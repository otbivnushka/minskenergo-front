import React from 'react'
import { MapPin, Clock, Phone, Printer, Mail, Globe } from 'lucide-react'
import { KioskLayout } from '@/components/widgets/user-layout'

const SuperiorOrgPage: React.FC = () => {
  return (
    <KioskLayout title="Вышестоящая организация" backTo="/appeals">
      <div className="scrollbar-kiosk flex h-full flex-col gap-6 overflow-y-auto">
        <div className="flex flex-col gap-6 rounded-card bg-[#F5F7FA] p-8">
          <div className="text-center">
            <div className="text-[40px] font-bold leading-tight text-primary">
              Государственное производственное объединение «Белэнерго»
            </div>
          </div>

          <div className="flex items-center justify-center rounded-card bg-white py-10">
            <img src="/belenergo.png" alt="belenergo" className="w-[50%]" />
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <MapPin size={28} className="text-primary" />
              </div>
              <div className="text-[26px] text-text-body">
                <span className="font-semibold text-primary">Адрес:</span> 220004, г. Минск, ул. Шорная, 17
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Clock size={28} className="text-primary" />
              </div>
              <div className="text-[26px] text-text-body">
                <span className="font-semibold text-primary">Режим работы ГПО «Белэнерго»:</span><br />
                <span className="font-medium">Рабочие дни:</span> с 8:30 до 17:30, обед с 12:30 до 13:30<br />
                <span className="font-medium">Выходные дни:</span> суббота, воскресенье
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Phone size={28} className="text-primary" />
              </div>
              <div className="text-[26px] text-text-body">
                <span className="font-semibold text-primary">Телефон:</span> +375 (17) 218-23-59
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Printer size={28} className="text-primary" />
              </div>
              <div className="text-[26px] text-text-body">
                <span className="font-semibold text-primary">Факс:</span> +375 (17) 218-26-39
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Mail size={28} className="text-primary" />
              </div>
              <div className="text-[26px] text-text-body">
                <span className="font-semibold text-primary">Email:</span> belenergo@belenergo.by
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Globe size={28} className="text-primary" />
              </div>
              <div className="text-[26px] text-text-body">
                <span className="font-semibold text-primary">Cайт ГПО «Белэнерго»:</span> www.belenergo.by
              </div>
            </div>
          </div>
        </div>
      </div>
    </KioskLayout>
  )
}

export { SuperiorOrgPage }
