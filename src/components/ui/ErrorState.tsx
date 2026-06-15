import { AlertTriangle, RefreshCw } from 'lucide-react'

interface Props {
  message?: string
  onRetry?: () => void
}

export function ErrorState({ message = 'Ошибка загрузки', onRetry }: Props) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <AlertTriangle size={48} className="text-error" strokeWidth={1.5} />
      <p className="text-[24px] text-text-body">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="flex items-center gap-2 rounded-[--radius-kiosk] bg-primary px-6 py-3 text-[20px] text-white active:bg-primary-light transition-colors"
        >
          <RefreshCw size={24} strokeWidth={2} />
          Повторить
        </button>
      )}
    </div>
  )
}
