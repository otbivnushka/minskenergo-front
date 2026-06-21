import React from 'react'
import { DepartmentCard, type Department } from '@/components/shared/contact-card'

interface DepartmentsContainerProps {
  departments: Department[]
}

const DepartmentsContainer: React.FC<DepartmentsContainerProps> = ({ departments }) => {
  return (
    <div className="flex flex-col gap-3">
      {departments.map((d) => (
        <DepartmentCard key={d.id} department={d} />
      ))}
      {departments.length === 0 && (
        <div className="py-12 text-center text-[24px] text-text-body">Ничего не найдено</div>
      )}
    </div>
  )
}

export { DepartmentsContainer }
