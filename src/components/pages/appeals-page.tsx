import React from 'react'
import { Building2, FileText, Users } from 'lucide-react'
import { KioskLayout } from '@/components/widgets/user-layout'
import { MenuButtonContainer } from '@/components/widgets/menu-button-container'
import type { Block } from './main-page'

const blocks: Block[] = [
  { title: 'Вышестоящая организация', icon: Building2, route: '/appeals/superior-org' },
  { title: 'Порядок рассмотрения обращений', icon: FileText, route: '/appeals/review-order' },
  { title: 'Личный прием', icon: Users, route: '/appeals/personal-reception' },
]

const AppealsPage: React.FC = () => {
  return (
    <KioskLayout title="Обращения граждан" backTo="/">
      <MenuButtonContainer blocks={blocks} />
    </KioskLayout>
  )
}

export { AppealsPage }
