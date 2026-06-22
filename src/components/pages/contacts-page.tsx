import React from 'react'
import { KioskLayout } from '@/components/widgets/user-layout'
import { useContacts } from '@/hooks/queries/useContacts'
import { LoadingSpinner, ErrorState } from '@/components/ui/'
import { ContactInfoList, ContactMapCard } from '@/components/shared/'

const ContactsPage: React.FC = () => {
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

  return (
    <KioskLayout title="Контактная информация" backTo="/">
      <div className="h-full flex justify-center items-center">
        <div className="flex justify-between bg-[#F5F7FA] rounded-card">
          <ContactInfoList contacts={contacts!} />
          <ContactMapCard transportInfo={contacts?.transportInfo ?? ''} mapImageUrl={contacts?.mapImageUrl ?? ''} />
        </div>
      </div>
    </KioskLayout>
  )
}

export { ContactsPage }
