import { useState } from 'react'
import { Search } from 'lucide-react'
import { KioskLayout } from '../widgets/KioskLayout'

const departments = [
  { name: 'Отдел кадров', phone: '8(017) 123-45-67', note: 'каб. 101' },
  { name: 'Бухгалтерия', phone: '8(017) 123-45-68', note: 'каб. 205' },
  { name: 'Учебный отдел', phone: '8(017) 123-45-69', note: 'каб. 110' },
  { name: 'Методический отдел', phone: '8(017) 123-45-70', note: 'каб. 112' },
  { name: 'Администрация', phone: '8(017) 123-45-71', note: 'каб. 301' },
  { name: 'IT-отдел', phone: '8(017) 123-45-72', note: 'каб. 208' },
  { name: 'Хозяйственный отдел', phone: '8(017) 123-45-73', note: 'каб. 105' },
  { name: 'Бухгалтерия', phone: '8(017) 123-45-68', note: 'каб. 205' },
  { name: 'Учебный отдел', phone: '8(017) 123-45-69', note: 'каб. 110' },
  { name: 'Методический отдел', phone: '8(017) 123-45-70', note: 'каб. 112' },
  { name: 'Администрация', phone: '8(017) 123-45-71', note: 'каб. 301' },
  { name: 'IT-отдел', phone: '8(017) 123-45-72', note: 'каб. 208' },
  { name: 'Хозяйственный отдел', phone: '8(017) 123-45-73', note: 'каб. 105' },
]

export function PhonebookPage() {
  const [query, setQuery] = useState('')

  const filtered = departments.filter((d) =>
    d.name.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <KioskLayout title="Телефонный справочник" backTo="/">
      <div className="mb-6 flex items-center gap-4 rounded-[--radius-kiosk] border border-divider px-6 py-4">
        <Search size={28} className="shrink-0 text-text-body" strokeWidth={1.8} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск по отделу..."
          className="min-h-0 flex-1 bg-transparent text-[24px] text-text-heading outline-none placeholder:text-text-body/50"
        />
      </div>
      <div className="flex flex-col gap-3">
        {filtered.map((d) => (
          <div
            key={d.name}
            className="flex items-center justify-between rounded-[--radius-card] border border-divider px-8 py-6"
          >
            <div>
              <div className="text-[26px] font-semibold text-text-heading">{d.name}</div>
              <div className="mt-1 text-[20px] text-text-body">{d.note}</div>
            </div>
            <div className="text-[28px] font-semibold text-primary">{d.phone}</div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="py-12 text-center text-[24px] text-text-body">
            Ничего не найдено
          </div>
        )}
      </div>
    </KioskLayout>
  )
}
