import React from 'react'
import { useState, type FormEvent } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'
import { KioskLayout } from '@/components/widgets/user-layout'
import { useCreateAppeal } from '@/hooks/queries/useCreateAppeal'

const AppealsPage: React.FC = () => {
  const [text, setText] = useState('')
  const [sent, setSent] = useState(false)
  const createAppeal = useCreateAppeal()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    createAppeal.mutate(text, {
      onSuccess: () => {
        setSent(true)
        setText('')
        setTimeout(() => setSent(false), 4000)
      },
    })
  }

  return (
    <KioskLayout title="Обращения граждан" backTo="/">
      {sent ? (
        <div className="flex flex-col items-center justify-center gap-6 py-20">
          <div className="flex h-25 w-25 items-center justify-center rounded-full bg-success/10">
            <CheckCircle2 size={60} strokeWidth={1.8} className="text-success" />
          </div>
          <div className="text-[32px] font-semibold text-success">Обращение отправлено</div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex h-full flex-col gap-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Введите текст обращения..."
            className="scrollbar-kiosk min-h-62.5 flex-1 resize-none rounded-kiosk border border-divider bg-[#F5F7FA] px-8 py-6 text-[24px] leading-relaxed text-primary outline-none placeholder:text-text-body/50 focus:border-primary"
            rows={6}
          />
          <button
            type="submit"
            disabled={!text.trim() || createAppeal.isPending}
            className="flex items-center justify-center gap-3 rounded-kiosk bg-primary px-10 py-5 text-[24px] font-semibold text-white active:bg-primary disabled:opacity-40 transition-colors duration-150"
          >
            <Send size={28} strokeWidth={2} />
            {createAppeal.isPending ? 'Отправка...' : 'Отправить'}
          </button>
        </form>
      )}
    </KioskLayout>
  )
}

export { AppealsPage }
