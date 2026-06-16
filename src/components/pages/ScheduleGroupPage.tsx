import { useParams } from 'react-router-dom'
import { KioskLayout } from '../widgets/KioskLayout'
import { useGroupLessons } from '../../hooks/queries/useGroupLessons'
import { LoadingSpinner } from '../ui/LoadingSpinner'
import { ErrorState } from '../ui/ErrorState'

export function ScheduleGroupPage() {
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
    <KioskLayout title={`Группа №${id}`} backTo="/schedule">
      <div className="overflow-hidden rounded-card border border-divider">
        <div className="grid grid-cols-[160px_140px_1fr_180px_200px] gap-0 bg-[#F5F7FA] text-[18px] font-semibold text-text-body">
          <div className="border-r border-divider px-5 py-4">Дата</div>
          <div className="border-r border-divider px-5 py-4">Время</div>
          <div className="border-r border-divider px-5 py-4">Тема</div>
          <div className="border-r border-divider px-5 py-4">Вид занятия</div>
          <div className="px-5 py-4">Место</div>
        </div>
        {lessons?.map((l, i) => (
          <div
            key={i}
            className="grid grid-cols-[160px_140px_1fr_180px_200px] gap-0 border-t border-divider text-[22px]"
          >
            <div className="border-r border-divider px-5 py-4 text-primary">{l.date}</div>
            <div className="border-r border-divider px-5 py-4 font-medium text-text-body">
              {l.timeStart}–{l.timeEnd}
            </div>
            <div className="border-r border-divider px-5 py-4 font-semibold text-primary">
              {l.topic}
            </div>
            <div className="border-r border-divider px-5 py-4 text-text-body">{l.lessonType}</div>
            <div className="px-5 py-4 text-text-body">{l.classroom}</div>
          </div>
        ))}
      </div>
    </KioskLayout>
  )
}
