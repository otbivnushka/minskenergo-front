import { MapPin, MapPinned, Mail, Clock } from 'lucide-react'
import { KioskLayout } from '../widgets/KioskLayout'

const rows = [
  { icon: MapPin, label: 'Юридический адрес', value: 'г. Минск, ул. Примерная, 1' },
  { icon: MapPinned, label: 'Фактический адрес', value: 'г. Минск, ул. Примерная, 1' },
  { icon: Mail, label: 'Email', value: 'info@example.by' },
  { icon: Clock, label: 'Часы работы', value: 'Пн—Пт: 08:00 – 17:00\nСб: 08:00 – 14:00' },
]

export function ContactsPage() {
  return (
    <KioskLayout title="Контактная информация" backTo="/">
      <div className="h-full flex justify-center items-center">
        <div className="flex justify-between bg-[#F5F7FA] rounded-card">
          <div className="flex flex-col gap-6">
            {rows.map((r) => (
              <div key={r.label} className="flex gap-5 px-8 py-6">
                <div className="flex h-15 w-15 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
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
          <div className="max-w-[20%]:">
            Схема проезда
            <img src="https://placehold.co/600x400" alt="map" />
            <p>Примечания: Lorem ipsum dolor sit amet</p>
          </div>
        </div>
      </div>
    </KioskLayout>
  )
}
