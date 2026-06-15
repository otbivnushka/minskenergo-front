import { useNavigate } from 'react-router-dom'
import { KioskLayout } from '../widgets/KioskLayout'

interface Group {
  id: number
  name: string
  period: string
}

const groups: Group[] = [
  { id: 1, name: 'Группа А-1', period: '18.05.2026 — 22.05.2026' },
  { id: 2, name: 'Группа Б-2', period: '15.06.2026 — 15.07.2026' },
  { id: 3, name: 'Группа В-3', period: '01.07.2026 — 31.07.2026' },
  { id: 4, name: 'Группа Г-4', period: '10.07.2026 — 10.08.2026' },
]

export function SchedulePage() {
  const navigate = useNavigate()

  return (
    <KioskLayout title="Расписание занятий" backTo="/">
      <div className="flex flex-col gap-4">
        {groups.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => navigate(`/schedule/${g.id}`)}
            className="flex flex-col gap-2 rounded-[--radius-card] border border-divider px-8 py-7 text-left active:border-primary active:bg-[#F0F4FA] transition-colors duration-150"
          >
            <div className="text-[30px] font-semibold text-text-heading">{g.name}</div>
            <div className="text-[20px] text-text-body">{g.period}</div>
          </button>
        ))}
      </div>
    </KioskLayout>
  )
}
