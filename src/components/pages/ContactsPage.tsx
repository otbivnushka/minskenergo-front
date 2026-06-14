import { MapPin, MapPinned, Mail, Clock, Bus } from 'lucide-react'
import { KioskLayout } from '../widgets/KioskLayout'

const rows = [
  { icon: MapPin, label: 'Юридический адрес', value: 'г. Минск, ул. Примерная, 1' },
  { icon: MapPinned, label: 'Фактический адрес', value: 'г. Минск, ул. Примерная, 1' },
  { icon: Mail, label: 'Email', value: 'info@example.by' },
  { icon: Clock, label: 'Часы работы', value: 'Пн—Пт: 08:00 – 17:00\nСб: 08:00 – 14:00' },
  { icon: Bus, label: 'Схема проезда', value: 'Автобусы №1, 25 до ост. «Учебный центр»' },
]

export function ContactsPage() {
  return (
    <KioskLayout title="Контактная информация" backTo="/">
      <div className="flex flex-col gap-6">
        {rows.map((r) => (
          <div key={r.label} className="flex gap-5 rounded-[--radius-card] bg-[#F5F7FA] px-8 py-6">
            <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <r.icon size={30} strokeWidth={1.8} />
            </div>
            <div>
              <div className="text-[20px] font-semibold text-text-body">{r.label}</div>
              <div className="mt-1 whitespace-pre-line text-[24px] leading-snug text-text-heading">
                {r.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </KioskLayout>
  )
}
