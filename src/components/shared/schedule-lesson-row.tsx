import clsx from 'clsx'
import React from 'react'
import type { ApiLesson } from '@/api/dto/groups.dto'
import { formatDateWithDay } from '@/utils/time'

interface ScheduleLessonRowProps {
  className?: string
  lesson: ApiLesson
}

const ScheduleLessonRow: React.FC<ScheduleLessonRowProps> = ({ className, lesson }) => {
  return (
    <div
      className={clsx(
        'grid grid-cols-[160px_140px_1fr_180px_200px] gap-0 border-t border-divider text-[22px]',
        className,
      )}
    >
      <div className="border-r border-divider px-5 py-4 text-primary">
        {formatDateWithDay(lesson.date)}
      </div>
      <div className="border-r border-divider px-5 py-4 font-medium text-text-body">
        {lesson.timeStart}–{lesson.timeEnd}
      </div>
      <div className="border-r border-divider px-5 py-4 font-semibold text-primary">
        {lesson.topic}
      </div>
      <div className="border-r border-divider px-5 py-4 text-text-body">{lesson.lessonType}</div>
      <div className="px-5 py-4 text-text-body">{lesson.classroom}</div>
    </div>
  )
}

export { ScheduleLessonRow }
