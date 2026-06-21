import { ChevronDown } from 'lucide-react'
import clsx from 'clsx'
import React from 'react'
import type { ApiAboutSection } from '@/api/dto/about.dto'

interface AboutSectionCardProps {
  className?: string
  section: ApiAboutSection
  isOpen: boolean
  onToggle: () => void
}

const AboutSectionCard: React.FC<AboutSectionCardProps> = ({ className, section, isOpen, onToggle }) => {
  return (
    <div className={clsx('overflow-hidden border-b border-divider last:border-b-0', className)}>
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center gap-4 px-6 py-5 active:bg-[#F0F4FA] transition-colors duration-150"
      >
        <div className="mt-2.5 flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-primary text-white" />
        <h2 className="flex-1 text-left h-min text-[28px] leading-none font-semibold text-primary">
          {section.title}
        </h2>
        <ChevronDown
          size={32}
          strokeWidth={2}
          className={clsx(
            'shrink-0 text-text-body transition-transform duration-300',
            isOpen && 'rotate-180',
          )}
        />
      </button>
      <div
        className={clsx(
          'grid transition-all duration-300 ease-in-out',
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <div
            dangerouslySetInnerHTML={{ __html: section.content }}
            className="scrollbar-kiosk max-h-100 overflow-y-auto border-t border-divider p-6 prose-content"
          />
        </div>
      </div>
    </div>
  )
}

export { AboutSectionCard }
