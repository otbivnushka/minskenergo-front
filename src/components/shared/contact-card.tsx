import clsx from 'clsx'
import React from 'react'

export interface Department {
  id: number
  name: string
  note: string
  phone: string
}

interface DepartmentCardProps {
  className?: string
  department: Department
}

const DepartmentCard: React.FC<DepartmentCardProps> = ({ className, department }) => {
  return (
    <div
      className={clsx(
        'flex items-center justify-between rounded-card border border-divider px-8 py-6',
        className,
      )}
    >
      <div>
        <div className="text-[26px] font-semibold text-primary">{department.name}</div>
        <div className="mt-1 text-[20px] text-text-body">{department.note}</div>
      </div>
      <div className="text-[28px] font-semibold text-primary">{department.phone}</div>
    </div>
  )
}

export { DepartmentCard }
