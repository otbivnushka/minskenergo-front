import clsx from 'clsx'
import React from 'react'
import type { ApiLesson } from '@/api/dto/groups.dto'
import { ScheduleHeaderRow } from './schedule-header-row'
import { ScheduleLessonRow } from './schedule-lesson-row'

interface ScheduleTableProps {
  className?: string
  lessons: ApiLesson[]
}

const ScheduleTable: React.FC<ScheduleTableProps> = ({ className, lessons }) => {
  return (
    <div className={clsx('overflow-hidden rounded-card border border-divider', className)}>
      <ScheduleHeaderRow />
      {lessons.map((l, i) => (
        <ScheduleLessonRow key={i} lesson={l} />
      ))}
    </div>
  )
}

export { ScheduleTable }
