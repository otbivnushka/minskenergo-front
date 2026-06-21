import React from 'react'
import { KioskLayout, GroupsContainer } from '@/components/widgets/'
import { useGroups } from '@/hooks/queries/useGroups'
import { LoadingSpinner, ErrorState } from '@/components/ui/'

const SchedulePage: React.FC = () => {
  const { data: groups, isPending, error, refetch } = useGroups()

  if (isPending)
    return (
      <KioskLayout title="Расписание занятий" backTo="/">
        <LoadingSpinner />
      </KioskLayout>
    )
  if (error)
    return (
      <KioskLayout title="Расписание занятий" backTo="/">
        <ErrorState onRetry={() => refetch()} />
      </KioskLayout>
    )

  return (
    <KioskLayout title="Расписание занятий" backTo="/">
      <GroupsContainer groups={groups} />
    </KioskLayout>
  )
}

export { SchedulePage }

export interface Group {
  id: number
  name: string
  dateStart: string
  dateEnd: string
}
