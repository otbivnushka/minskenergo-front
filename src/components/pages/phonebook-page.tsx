import React from 'react'
import { useState } from 'react'
import { KioskLayout } from '@/components/widgets/user-layout'
import { useDepartments } from '@/hooks/queries/useDepartments'
import { LoadingSpinner, ErrorState, SearchInput } from '@/components/ui/'
import { DepartmentsContainer } from '@/components/widgets'

const PhonebookPage: React.FC = () => {
  const { data: departments, isPending, error, refetch } = useDepartments()
  const [query, setQuery] = useState('')

  if (isPending)
    return (
      <KioskLayout title="Телефонный справочник" backTo="/">
        <LoadingSpinner />
      </KioskLayout>
    )
  if (error)
    return (
      <KioskLayout title="Телефонный справочник" backTo="/">
        <ErrorState onRetry={() => refetch()} />
      </KioskLayout>
    )

  const filtered = (departments ?? []).filter((d) =>
    d.name.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <KioskLayout title="Телефонный справочник" backTo="/">
      <SearchInput query={query} setQuery={setQuery} className="mb-6" />
      <DepartmentsContainer departments={filtered} />
    </KioskLayout>
  )
}

export { PhonebookPage }
