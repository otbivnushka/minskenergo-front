import clsx from 'clsx'
import React from 'react'
import type { LucideIcon } from 'lucide-react'

interface ContactInfoCardProps {
  className?: string
  icon: LucideIcon
  label: string
  value: string
}

const ContactInfoCard: React.FC<ContactInfoCardProps> = ({ className, icon: Icon, label, value }) => {
  return (
    <div className={clsx('flex gap-5 px-8 py-6', className)}>
      <div className="flex h-15 w-15 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon size={30} strokeWidth={1.8} />
      </div>
      <div>
        <div className="text-[20px] font-semibold text-text-body">{label}</div>
        <div className="mt-1 whitespace-pre-line text-[24px] leading-snug text-primary">{value}</div>
      </div>
    </div>
  )
}

export { ContactInfoCard }
