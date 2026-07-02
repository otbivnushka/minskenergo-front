import React from 'react'
import { KioskLayout } from '@/components/widgets/user-layout'
import { AppealInfoContent } from '@/components/shared/appeal-info-content'

const SuperiorOrgPage: React.FC = () => {
  return (
    <KioskLayout title="Вышестоящая организация" backTo="/appeals">
      <AppealInfoContent infoKey="superior-org" />
    </KioskLayout>
  )
}

export { SuperiorOrgPage }
