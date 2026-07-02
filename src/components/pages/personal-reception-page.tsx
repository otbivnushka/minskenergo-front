import React from 'react'
import { KioskLayout } from '@/components/widgets/user-layout'
import { AppealInfoContent } from '@/components/shared/appeal-info-content'

const PersonalReceptionPage: React.FC = () => {
  return (
    <KioskLayout title="Личный приём граждан" backTo="/appeals">
      <AppealInfoContent infoKey="personal-reception" />
    </KioskLayout>
  )
}

export { PersonalReceptionPage }
