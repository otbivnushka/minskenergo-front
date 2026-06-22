import clsx from 'clsx'
import React from 'react'
import type { ApiContactInfo } from '@/api/dto/contacts.dto'
import { MapPin, MapPinned, Mail, Clock } from 'lucide-react'
import { ContactInfoCard } from './contact-info-card'

interface ContactInfoListProps {
  className?: string
  contacts: ApiContactInfo
}

const rows: { icon: typeof MapPin; label: keyof ApiContactInfo }[] = [
  { icon: MapPin, label: 'legalAddress' },
  { icon: MapPinned, label: 'actualAddress' },
  { icon: Mail, label: 'email' },
  { icon: Clock, label: 'workHours' },
]

const labels: Record<keyof ApiContactInfo, string> = {
  legalAddress: 'Юридический адрес',
  actualAddress: 'Фактический адрес',
  email: 'Email',
  workHours: 'Часы работы',
  transportInfo: '',
  mapImageUrl: '',
}

const ContactInfoList: React.FC<ContactInfoListProps> = ({ className, contacts }) => {
  return (
    <div className={clsx('flex flex-col gap-6', className)}>
      {rows.map((r) => (
        <ContactInfoCard
          key={r.label}
          icon={r.icon}
          label={labels[r.label]}
          value={contacts[r.label]}
        />
      ))}
    </div>
  )
}

export { ContactInfoList }
