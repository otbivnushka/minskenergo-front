import clsx from 'clsx'
import React from 'react'

interface ScheduleHeaderRowProps {
  className?: string
}

const ScheduleHeaderRow: React.FC<ScheduleHeaderRowProps> = ({ className }) => {
  return (
    <div
      className={clsx(
        'grid grid-cols-[160px_140px_1fr_180px_200px] gap-0 bg-[#F5F7FA] text-[18px] font-semibold text-text-body',
        className,
      )}
    >
      <div className="border-r border-divider px-5 py-4">Дата</div>
      <div className="border-r border-divider px-5 py-4">Время</div>
      <div className="border-r border-divider px-5 py-4">Тема</div>
      <div className="border-r border-divider px-5 py-4">Вид занятия</div>
      <div className="px-5 py-4">Место</div>
    </div>
  )
}

export { ScheduleHeaderRow }
