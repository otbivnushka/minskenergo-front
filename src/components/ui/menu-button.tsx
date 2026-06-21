import clsx from 'clsx'
import { ChevronRight, type LucideIcon } from 'lucide-react'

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
      <div className="p-3 rounded-card bg-white">
        <Icon size={80} className="text-primary" />
      </div>
      <div className="text-center w-full flex justify-center">
        <div className="text-[40px] font-semibold leading-tight text-white">{title}</div>
      </div>
      <div>
        <ChevronRight size={40} className="text-white" />
      </div>
    </button>
  )
}

export { MenuButton }
