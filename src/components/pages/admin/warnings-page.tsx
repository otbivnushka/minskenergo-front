import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import React from 'react'
import { AdminLayout } from '../../widgets/admin-layout'
import {
  useWarnings,
  useCreateWarning,
  useUpdateWarning,
  useDeleteWarning,
} from '../../../hooks/queries/useWarnings'

const AdminWarningsPage: React.FC = () => {
  const { data: warnings, isPending } = useWarnings()
  const create = useCreateWarning()
  const update = useUpdateWarning()
  const remove = useDeleteWarning()
  const [modal, setModal] = useState<null | 'create' | number>(null)
  const [text, setText] = useState('')

  const openCreate = () => {
    setText('')
    setModal('create')
  }

  const openEdit = (w: { id: number; text: string }) => {
    setText(w.text)
    setModal(w.id)
  }

  const save = () => {
    if (!text.trim()) return
    if (modal === 'create') {
      create.mutate(text, { onSuccess: () => setModal(null) })
    } else {
      update.mutate({ id: modal as number, text }, { onSuccess: () => setModal(null) })
    }
  }

  return (
    <AdminLayout>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Предупреждения</h1>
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
      ) : !warnings?.length ? (
        <div className="py-10 text-center text-gray-400">Нет предупреждений</div>
      ) : (
        <div className="space-y-3">
          {warnings.map((w) => (
            <div
              key={w.id}
              className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white px-5 py-4"
            >
              <div className="flex-1 min-w-0">
                <div className="font-medium text-gray-900">{w.text}</div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(w)}
                  className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-primary transition-colors"
                >
                  <Pencil size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Удалить предупреждение?')) remove.mutate(w.id)
                  }}
                  className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          onClick={() => setModal(null)}
        >
          <div
            className="w-[520px] rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              {modal === 'create' ? 'Добавить предупреждение' : 'Редактировать предупреждение'}
            </h2>

            <div className="mb-6 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Текст</label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary resize-none"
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
                disabled={!text.trim()}
                className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary transition-colors disabled:opacity-60"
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

export { AdminWarningsPage }
