import { useNavigate } from 'react-router-dom'
import { KioskLayout } from '../widgets/KioskLayout'
import { useGroups } from '../../hooks/queries/useGroups'
import { LoadingSpinner } from '../ui/LoadingSpinner'
import { ErrorState } from '../ui/ErrorState'

export function SchedulePage() {
  const navigate = useNavigate()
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
      <div className="flex flex-col gap-4">
        {groups?.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => navigate(`/schedule/${g.id}`)}
            className="flex flex-col gap-2 rounded-card border border-divider px-8 py-7 text-left active:border-primary active:bg-[#F0F4FA] transition-colors duration-150"
          >
            <div className="text-[30px] font-semibold text-primary">{g.name}</div>
            <div className="text-[20px] text-text-body">
              {g.dateStart} — {g.dateEnd}
            </div>
          </button>
        ))}
      </div>
    </KioskLayout>
  )
}
