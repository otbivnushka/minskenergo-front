import { useNavigate } from 'react-router-dom'
import type { Group } from '@/components/pages/schedule-page'
import clsx from 'clsx'
import { formatDate } from '@/utils/time'

interface GroupCardProps {
  className?: string
  group: Group
}

const GroupCard: React.FC<GroupCardProps> = ({ className, group }) => {
  const navigate = useNavigate()

  return (
    <button
      type="button"
      onClick={() => navigate(`/schedule/${group.id}`)}
      className={clsx(
        'flex flex-col gap-2 rounded-card border border-divider px-8 py-7 text-left active:border-primary active:bg-[#F0F4FA] transition-colors duration-150',
        className,
      )}
    >
      <div className="text-[30px] font-semibold text-primary">{group.name}</div>
      <div className="text-[20px] text-text-body">
        {formatDate(group.dateStart)} — {formatDate(group.dateEnd)}
      </div>
    </button>
  )
}

export { GroupCard }
