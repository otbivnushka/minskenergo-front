import { MapPin, MapPinned, Mail, Clock } from 'lucide-react'
import { KioskLayout } from '../widgets/KioskLayout'
import { useContacts } from '../../hooks/queries/useContacts'
import { LoadingSpinner } from '../ui/LoadingSpinner'
import { ErrorState } from '../ui/ErrorState'

export function ContactsPage() {
  const { data: contacts, isPending, error, refetch } = useContacts()

  if (isPending)
    return (
      <KioskLayout title="Контактная информация" backTo="/">
        <LoadingSpinner />
      </KioskLayout>
    )
  if (error)
    return (
      <KioskLayout title="Контактная информация" backTo="/">
        <ErrorState onRetry={() => refetch()} />
      </KioskLayout>
    )

  const rows = [
    { icon: MapPin, label: 'Юридический адрес', value: contacts?.legalAddress ?? '' },
    { icon: MapPinned, label: 'Фактический адрес', value: contacts?.actualAddress ?? '' },
    { icon: Mail, label: 'Email', value: contacts?.email ?? '' },
    { icon: Clock, label: 'Часы работы', value: contacts?.workHours ?? '' },
  ]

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
                  <div className="mt-1 whitespace-pre-line text-[24px] leading-snug text-primary">
                    {r.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="max-w-[20%]:">
            Схема проезда
            <img src="https://placehold.co/600x400" alt="map" />
            <p>{contacts?.transportInfo}</p>
          </div>
        </div>
      </div>
    </KioskLayout>
  )
}
