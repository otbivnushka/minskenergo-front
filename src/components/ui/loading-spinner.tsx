import { Loader2 } from 'lucide-react'

export function LoadingSpinner() {
  return (
    <div className="flex h-full items-center justify-center">
      <Loader2 size={48} className="animate-spin text-primary" strokeWidth={1.5} />
    </div>
  )
}
