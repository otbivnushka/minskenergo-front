import React from 'react'
import { KioskLayout } from '@/components/widgets/user-layout'
import { useAboutSections } from '@/hooks/queries/useAboutSections'
import { LoadingSpinner, ErrorState } from '@/components/ui/'
import { AboutAccordion } from '@/components/shared/about-accordion'

const AboutPage: React.FC = () => {
  const { data: sections, isPending, error, refetch } = useAboutSections()

  if (isPending)
    return (
      <KioskLayout title="Об организации" backTo="/">
        <LoadingSpinner />
      </KioskLayout>
    )
  if (error)
    return (
      <KioskLayout title="Об организации" backTo="/">
        <ErrorState onRetry={() => refetch()} />
      </KioskLayout>
    )

  return (
    <KioskLayout title="Об организации" backTo="/">
      <div className="h-full flex justify-center items-center">
        <AboutAccordion sections={sections ?? []} />
      </div>
    </KioskLayout>
  )
}

export { AboutPage }
