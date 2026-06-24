import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Pencil, Trash2, BookOpen } from 'lucide-react'
import type { ApiGroup } from '../../../api/dto/groups.dto'
import {
  useGroups,
  useCreateGroup,
  useUpdateGroup,
  useDeleteGroup,
} from '../../../hooks/queries/useGroups'
import { useCurriculums } from '../../../hooks/queries/useCurriculums'
import { AdminLayout } from '../../widgets/admin-layout'
import { formatDate } from '@/utils/time'

const AdminGroupsPage: React.FC = () => {
  const navigate = useNavigate()
  const { data: groups, isPending } = useGroups()
  const { data: curriculums } = useCurriculums()
  const create = useCreateGroup()
  const update = useUpdateGroup()
  const remove = useDeleteGroup()
  const [modal, setModal] = useState<null | 'create' | number>(null)
  const [name, setName] = useState('')
  const [curriculumId, setCurriculumId] = useState(0)
  const [dateStart, setDateStart] = useState('')
  const [dateEnd, setDateEnd] = useState('')

  const openCreate = () => {
    setName('')
    setCurriculumId(0)
    setDateStart('')
    setDateEnd('')
    setModal('create')
  }
  const openEdit = (g: ApiGroup) => {
    setName(g.name)
    setCurriculumId(g.curriculumId ?? 0)
    setDateStart(g.dateStart)
    setDateEnd(g.dateEnd)
    setModal(g.id)
  }

  const save = () => {
    const data: Record<string, unknown> = { name, dateStart, dateEnd }
    if (curriculumId > 0) data.curriculumId = curriculumId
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
        <h1 className="text-2xl font-semibold text-gray-900">Группы</h1>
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
                <th className="px-5 py-3 font-medium">Дата начала</th>
                <th className="px-5 py-3 font-medium">Дата конца</th>
                <th className="px-5 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {groups?.map((g) => (
                <tr key={g.id} className="border-t border-gray-100">
                  <td className="px-5 py-3 font-medium text-gray-900">{g.name}</td>
                  <td className="px-5 py-3 text-gray-600">{formatDate(g.dateStart)}</td>
                  <td className="px-5 py-3 text-gray-600">{formatDate(g.dateEnd)}</td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => navigate(`/admin/groups/${g.id}/lessons`)}
                        className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-primary hover:bg-primary/5 transition-colors"
                      >
                        <BookOpen size={14} /> Занятия
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(g)}
                        className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-primary transition-colors"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm('Удалить?')) remove.mutate(g.id)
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
              <label className="text-sm font-medium text-gray-700">Учебная программа</label>
              <select
                value={curriculumId}
                onChange={(e) => setCurriculumId(Number(e.target.value))}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              >
                <option value={0}>— без программы —</option>
                {curriculums?.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1 mb-3">
              <label className="text-sm font-medium text-gray-700">Дата начала</label>
              <input
                type="date"
                value={dateStart}
                onChange={(e) => setDateStart(e.target.value)}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1 mb-6">
              <label className="text-sm font-medium text-gray-700">Дата конца</label>
              <input
                type="date"
                value={dateEnd}
                onChange={(e) => setDateEnd(e.target.value)}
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

export { AdminGroupsPage }
