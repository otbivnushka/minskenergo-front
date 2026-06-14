import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

interface Props {
  to?: string
  label?: string
}

export function BackButton({ to, label = 'Назад' }: Props) {
  const navigate = useNavigate()

  return (
    <button
      type="button"
      onClick={() => navigate(to ?? -1 as unknown as string)}
      className="flex h-[150px] w-[150px] shrink-0 flex-col items-center justify-center gap-1 rounded-[--radius-kiosk] bg-primary text-white active:scale-95 active:bg-primary-light transition-transform duration-150"
    >
      <ArrowLeft size={40} strokeWidth={2.5} />
      <span className="text-[18px] font-medium leading-tight">{label}</span>
    </button>
  )
}
