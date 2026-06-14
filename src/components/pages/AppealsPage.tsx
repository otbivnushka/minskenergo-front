import { useState, type FormEvent } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'
import { KioskLayout } from '../widgets/KioskLayout'

export function AppealsPage() {
  const [text, setText] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    setSent(true)
    setTimeout(() => {
      setText('')
      setSent(false)
    }, 4000)
  }

  return (
    <KioskLayout title="Обращения граждан" backTo="/">
      {sent ? (
        <div className="flex flex-col items-center justify-center gap-6 py-20">
          <div className="flex h-[100px] w-[100px] items-center justify-center rounded-full bg-success/10">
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
            className="scrollbar-kiosk min-h-[250px] flex-1 resize-none rounded-[--radius-kiosk] border border-divider bg-[#F5F7FA] px-8 py-6 text-[24px] leading-relaxed text-text-heading outline-none placeholder:text-text-body/50 focus:border-primary"
            rows={6}
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="flex items-center justify-center gap-3 rounded-[--radius-kiosk] bg-primary px-10 py-5 text-[24px] font-semibold text-white active:bg-primary-light disabled:opacity-40 transition-colors duration-150"
          >
            <Send size={28} strokeWidth={2} />
            Отправить
          </button>
        </form>
      )}
    </KioskLayout>
  )
}
