import React from 'react'
import { useState } from 'react'
import type { ApiContactInfo } from '../../../api/dto/contacts.dto'
import { useContacts, useUpdateContact } from '../../../hooks/queries/useContacts'
import { AdminLayout } from '../../widgets/admin-layout'

const AdminContactsPage: React.FC = () => {
  const { data, isPending } = useContacts()
  const update = useUpdateContact()
  const [form, setForm] = useState<ApiContactInfo | null>(null)

  if (isPending)
    return (
      <AdminLayout>
        <div className="text-gray-400">Загрузка…</div>
      </AdminLayout>
    )

  const c = data as ApiContactInfo | undefined
  if (!form && c) setForm({ ...c })

  const set = (key: keyof ApiContactInfo, value: string) => {
    if (form) setForm({ ...form, [key]: value })
  }

  const save = () => {
    if (form) update.mutate(form as never)
  }

  const fields: { key: keyof ApiContactInfo; label: string }[] = [
    { key: 'legalAddress', label: 'Юридический адрес' },
    { key: 'actualAddress', label: 'Фактический адрес' },
    { key: 'email', label: 'Email' },
    { key: 'workHours', label: 'Часы работы' },
    { key: 'transportInfo', label: 'Транспорт' },
    { key: 'mapImageUrl', label: 'Карта (URL изображения)' },
  ]

  return (
    <AdminLayout>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Контакты</h1>
        <button
          type="button"
          onClick={save}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary transition-colors"
        >
          Сохранить
        </button>
      </div>
      <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
        {fields.map(({ key, label }) => (
          <div key={key} className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">{label}</label>
            <input
              type="text"
              value={form?.[key] ?? ''}
              onChange={(e) => set(key, e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
            />
          </div>
        ))}
      </div>
    </AdminLayout>
  )
}

export { AdminContactsPage }
