import clsx from 'clsx'
import React from 'react'
import type { Block } from '@/components/pages/main-page'
import { MenuButton } from '@/components/ui/'
import { useNavigate } from 'react-router-dom'

interface MenuButtonContainerProps {
  className?: string
  blocks: Block[]
}

const MenuButtonContainer: React.FC<MenuButtonContainerProps> = ({ className, blocks }) => {
  const navigate = useNavigate()

  return (
    <div
      className={clsx(
        'flex flex-1 items-center justify-center flex-col gap-7.5 px-8.75 py-2.5',
        className,
      )}
    >
      {blocks.map((b) => (
        <MenuButton key={b.title} onClick={() => navigate(b.route)} Icon={b.icon} title={b.title} />
      ))}
    </div>
  )
}

export { MenuButtonContainer }
