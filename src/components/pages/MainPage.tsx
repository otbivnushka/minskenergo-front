import { useNavigate } from 'react-router-dom'
import {
  Calendar,
  Phone,
  BookUser,
  Building2,
  MessageSquareText,
  type LucideIcon,
} from 'lucide-react'
import { KioskLayout } from '../widgets/KioskLayout'
import { Carousel } from '../widgets/Carousel'
import clsx from 'clsx'

const blocks: { title: string; icon: LucideIcon; route: string }[] = [
  { title: 'Расписание занятий', icon: Calendar, route: '/schedule' },
  { title: 'Контактная информация', icon: Phone, route: '/contacts' },
  { title: 'Телефонный справочник', icon: BookUser, route: '/phonebook' },
  { title: 'Об организации', icon: Building2, route: '/about' },
  { title: 'Обращения граждан', icon: MessageSquareText, route: '/appeals' },
]

export function MainPage() {
  const navigate = useNavigate()

  return (
    <KioskLayout title="Главная">
      <div className="flex min-h-full flex-col">
        <Carousel />
        <div className="flex flex-1 items-center justify-center flex-col gap-7.5 px-8.75 pb-2.5">
          {blocks.map((b) => (
            <MenuButton
              key={b.title}
              onClick={() => navigate(b.route)}
              Icon={b.icon}
              title={b.title}
            />
          ))}
        </div>
      </div>
    </KioskLayout>
  )
}

interface MenuButtonProps {
  className?: string
  onClick: () => void
  Icon: LucideIcon
  title: string
}

const MenuButton: React.FC<MenuButtonProps> = ({ className, onClick, Icon, title }) => {
  return (
    <button
      onClick={() => onClick()}
      className={clsx(
        'max-w-187.5 max-h-37.5 w-full p-8 flex flex-1 items-center gap-6 bg-primary rounded-kiosk',
        className,
      )}
    >
      <Icon size={80} className='text-white'/>
      <div className="text-center w-full flex justify-center">
        <div className="text-[40px] font-semibold leading-tight text-white">{title}</div>
      </div>
    </button>
  )
}

export { MenuButton }
