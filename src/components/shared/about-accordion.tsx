import { useState } from 'react'
import clsx from 'clsx'
import React from 'react'
import type { ApiAboutSection } from '@/api/dto/about.dto'
import { AboutSectionCard } from './about-section-card'

interface AboutAccordionProps {
  className?: string
  sections: ApiAboutSection[]
}

const AboutAccordion: React.FC<AboutAccordionProps> = ({ className, sections }) => {
  const [open, setOpen] = useState<number>(0)

  return (
    <div className={clsx('flex flex-col gap-3 border border-divider rounded-card', className)}>
      {sections.map((s, i) => (
        <AboutSectionCard
          key={s.id}
          section={s}
          isOpen={open === i}
          onToggle={() => setOpen(open === i ? -1 : i)}
        />
      ))}
    </div>
  )
}

export { AboutAccordion }
