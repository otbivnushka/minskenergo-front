import React from 'react'
import {
  Calendar,
  Phone,
  BookUser,
  Building2,
  MessageSquareText,
  type LucideIcon,
} from 'lucide-react'
import { KioskLayout, MenuButtonContainer } from '@/components/widgets/'
import { Carousel, WarningCard } from '@/components/shared/'

export interface Block {
  title: string
  icon: LucideIcon
  route: string
}

const blocks: Block[] = [
  { title: 'Расписание занятий', icon: Calendar, route: '/schedule' },
  { title: 'Контактная информация', icon: Phone, route: '/contacts' },
  { title: 'Телефонный справочник', icon: BookUser, route: '/phonebook' },
  { title: 'Об организации', icon: Building2, route: '/about' },
  { title: 'Обращения граждан', icon: MessageSquareText, route: '/appeals' },
]

const MainPage: React.FC = () => {
  return (
    <KioskLayout title="Главная">
      <div className="flex-1 flex flex-col">
        <WarningCard />
        <Carousel />
        <MenuButtonContainer blocks={blocks} />
      </div>
    </KioskLayout>
  )
}

export { MainPage }
