import { useState } from 'react'
import { Search } from 'lucide-react'
import { KioskLayout } from '../widgets/KioskLayout'
import { useDepartments } from '../../hooks/queries/useDepartments'
import { LoadingSpinner } from '../ui/LoadingSpinner'
import { ErrorState } from '../ui/ErrorState'

export function PhonebookPage() {
  const { data: departments, isPending, error, refetch } = useDepartments()
  const [query, setQuery] = useState('')

  if (isPending)
    return (
      <KioskLayout title="Телефонный справочник" backTo="/">
        <LoadingSpinner />
      </KioskLayout>
    )
  if (error)
    return (
      <KioskLayout title="Телефонный справочник" backTo="/">
        <ErrorState onRetry={() => refetch()} />
      </KioskLayout>
    )

  const filtered = (departments ?? []).filter((d) =>
    d.name.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <KioskLayout title="Телефонный справочник" backTo="/">
      <div className="mb-6 flex items-center gap-4 rounded-kiosk border border-divider px-6 py-4">
        <Search size={28} className="shrink-0 text-text-body" strokeWidth={1.8} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск по отделу..."
          className="min-h-0 flex-1 bg-transparent text-[24px] text-primary outline-none placeholder:text-text-body/50"
        />
      </div>
      <div className="flex flex-col gap-3">
        {filtered.map((d) => (
          <div
            key={d.id}
            className="flex items-center justify-between rounded-card border border-divider px-8 py-6"
          >
            <div>
              <div className="text-[26px] font-semibold text-primary">{d.name}</div>
              <div className="mt-1 text-[20px] text-text-body">{d.note}</div>
            </div>
            <div className="text-[28px] font-semibold text-primary">{d.phone}</div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="py-12 text-center text-[24px] text-text-body">Ничего не найдено</div>
        )}
      </div>
    </KioskLayout>
  )
}
