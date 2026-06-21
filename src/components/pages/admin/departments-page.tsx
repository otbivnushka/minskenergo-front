import React from 'react'
import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import type { ApiDepartment } from '../../../api/dto/departments.dto'
import {
  useDepartments,
  useCreateDepartment,
  useUpdateDepartment,
  useDeleteDepartment,
} from '../../../hooks/queries/useDepartments'
import { AdminLayout } from '../../widgets/admin-layout'

const AdminDepartmentsPage: React.FC = () => {
  const { data: departments, isPending } = useDepartments()
  const create = useCreateDepartment()
  const update = useUpdateDepartment()
  const remove = useDeleteDepartment()
  const [modal, setModal] = useState<null | 'create' | number>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')

  const openCreate = () => {
    setName('')
    setPhone('')
    setNote('')
    setModal('create')
  }
  const openEdit = (d: ApiDepartment) => {
    setName(d.name)
    setPhone(d.phone)
    setNote(d.note)
    setModal(d.id)
  }

  const save = () => {
    const data = { name, phone, note }
    if (modal === 'create') create.mutate(data as never, { onSuccess: () => setModal(null) })
    else
      update.mutate(
        { id: modal as number, data: data as never },
        { onSuccess: () => setModal(null) },
      )
  }

  return (
    <AdminLayout>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Справочник</h1>
        <button
          type="button"
          onClick={openCreate}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary transition-colors"
        >
          <Plus size={18} /> Добавить
        </button>
      </div>
      {isPending ? (
        <div className="text-gray-400">Загрузка…</div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">Название</th>
                <th className="px-5 py-3 font-medium">Телефон</th>
                <th className="px-5 py-3 font-medium">Примечание</th>
                <th className="w-[120px] px-5 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {departments?.map((d) => (
                <tr key={d.id} className="border-t border-gray-100">
                  <td className="px-5 py-3 font-medium text-gray-900">{d.name}</td>
                  <td className="px-5 py-3 text-gray-600">{d.phone}</td>
                  <td className="px-5 py-3 text-gray-600">{d.note}</td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(d)}
                        className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-primary transition-colors"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm('Удалить?')) remove.mutate(d.id)
                        }}
                        className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {modal !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          onClick={() => setModal(null)}
        >
          <div
            className="w-[460px] rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              {modal === 'create' ? 'Добавить' : 'Редактировать'}
            </h2>
            <div className="flex flex-col gap-1 mb-3">
              <label className="text-sm font-medium text-gray-700">Название</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1 mb-3">
              <label className="text-sm font-medium text-gray-700">Телефон</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1 mb-6">
              <label className="text-sm font-medium text-gray-700">Примечание</label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setModal(null)}
                className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={save}
                className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary transition-colors"
              >
                Сохранить
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}

export { AdminDepartmentsPage }
