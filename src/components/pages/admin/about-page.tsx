import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Pencil, Trash2, ExternalLink } from 'lucide-react'
import type { ApiAboutSection } from '../../../api/dto/about.dto'
import {
  useAboutSections,
  useCreateAboutSection,
  useUpdateAboutSection,
  useDeleteAboutSection,
} from '../../../hooks/queries/useAboutSections'
import { AdminLayout } from '../../widgets/admin-layout'

const AdminAboutPage: React.FC = () => {
  const navigate = useNavigate()
  const { data: sections, isPending } = useAboutSections()
  const create = useCreateAboutSection()
  const update = useUpdateAboutSection()
  const remove = useDeleteAboutSection()
  const [modal, setModal] = useState<null | 'create' | number>(null)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [icon, setIcon] = useState('')

  const openCreate = () => {
    setTitle('')
    setContent('')
    setIcon('')
    setModal('create')
  }
  const openEdit = (s: ApiAboutSection) => {
    setTitle(s.title)
    setContent(s.content)
    setIcon(s.icon)
    setModal(s.id)
  }

  const save = () => {
    const data = { title, content, icon }
    if (modal === 'create') create.mutate(data as never, { onSuccess: () => setModal(null) })
    else
      update.mutate(
        { id: modal as number, data: data as never },
        { onSuccess: () => setModal(null) },
      )
  }

  const handleEditContent = async () => {
    if (modal === 'create') {
      const data = { title, content: '', icon }
      create.mutate(data as never, {
        onSuccess: (created) => {
          navigate(`/admin/about/edit?id=${(created as ApiAboutSection).id}`)
        },
      })
    } else {
      navigate(`/admin/about/edit?id=${modal}`, { state: { content } })
    }
  }

  return (
    <AdminLayout>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Об организации</h1>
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
        <div className="space-y-3">
          {sections?.map((s) => (
            <div
              key={s.id}
              className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white px-5 py-4"
            >
              <div className="flex-1">
                <div className="font-semibold text-gray-900">{s.title}</div>
                <div className="mt-1 text-sm text-gray-600 line-clamp-2">{s.content}</div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(s)}
                  className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-primary transition-colors"
                >
                  <Pencil size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Удалить?')) remove.mutate(s.id)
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
              {modal === 'create' ? 'Добавить' : 'Редактировать'}
            </h2>
            <div className="flex flex-col gap-1 mb-3">
              <label className="text-sm font-medium text-gray-700">Заголовок</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1 mb-3">
              <label className="text-sm font-medium text-gray-700">Иконка</label>
              <input
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1 mb-6">
              <label className="text-sm font-medium text-gray-700">Текст</label>
              <button
                type="button"
                onClick={handleEditContent}
                className="flex items-center justify-center gap-2 w-full rounded-lg border border-dashed border-gray-300 px-4 py-3 text-sm font-medium text-gray-600 hover:border-primary hover:text-primary transition-colors"
              >
                <ExternalLink size={16} /> Редактировать
              </button>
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

export { AdminAboutPage }
