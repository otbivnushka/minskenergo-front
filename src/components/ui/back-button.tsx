import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

interface Props {
  to?: string
}

export function BackButton({ to }: Props) {
  const navigate = useNavigate()

  return (
    <button
      type="button"
      onClick={() => navigate(to ?? (-1 as unknown as string))}
      className="flex gap-4 shrink-0 items-center justify-center rounded-kiosk active:scale-95 transition-transform duration-150"
    >
      <ArrowLeft size={40} strokeWidth={2.5} />
      <span className="font-medium leading-tight">Назад</span>
    </button>
  )
}
