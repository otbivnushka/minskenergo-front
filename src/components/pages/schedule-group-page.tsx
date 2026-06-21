import React from 'react'
import { useParams } from 'react-router-dom'
import { KioskLayout } from '@/components/widgets/'
import { useGroupLessons } from '@/hooks/queries/useGroupLessons'
import { LoadingSpinner, ErrorState } from '@/components/ui'
import { ScheduleTable } from '@/components/shared/'

const ScheduleGroupPage: React.FC = () => {
  const { groupId } = useParams<{ groupId: string }>()
  const id = Number(groupId)
  const { data: lessons, isPending, error, refetch } = useGroupLessons(id)

  if (isPending)
    return (
      <KioskLayout title="Группа" backTo="/schedule">
        <LoadingSpinner />
      </KioskLayout>
    )
  if (error)
    return (
      <KioskLayout title="Группа" backTo="/schedule">
        <ErrorState onRetry={() => refetch()} />
      </KioskLayout>
    )

  return (
    <KioskLayout title="Расписание" backTo="/schedule">
      <ScheduleTable lessons={lessons ?? []} />
    </KioskLayout>
  )
}

export { ScheduleGroupPage }
