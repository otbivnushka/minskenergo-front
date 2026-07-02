import React from 'react'
import { KioskLayout } from '@/components/widgets/user-layout'
import { AppealInfoContent } from '@/components/shared/appeal-info-content'

const ReviewOrderPage: React.FC = () => {
  return (
    <KioskLayout title="Порядок рассмотрения обращений" backTo="/appeals">
      <AppealInfoContent infoKey="review-procedure" />
    </KioskLayout>
  )
}

export { ReviewOrderPage }
