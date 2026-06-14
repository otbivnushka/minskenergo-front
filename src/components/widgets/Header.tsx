import { useDateTime } from '../../hooks/useDateTime'
import Logo from '../../assets/logo.svg'


export function Header() {
  const dateTime = useDateTime()

  return (
    <header className="flex h-25 shrink-0 items-center justify-between bg-primary px-10 text-white">
      <img className='w-63' src={Logo} alt="logo" />
      <div className="text-right text-[20px] font-medium leading-tight text-white/90">
        {dateTime}
      </div>
    </header>
  )
}
