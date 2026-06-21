import React from 'react'
import { useState, useMemo, useRef } from 'react'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import type { ApiCurriculum, CreateCurriculumDto } from '../../../api/dto/curriculums.dto'
import {
  useCurriculums,
  useCreateCurriculum,
  useUpdateCurriculum,
  useDeleteCurriculum,
} from '../../../hooks/queries/useCurriculums'
import { useTopics } from '../../../hooks/queries/useTopics'
import { AdminLayout } from '../../widgets/admin-layout'

const AdminCurriculumsPage: React.FC = () => {
  const { data: curriculums, isPending } = useCurriculums()
  const create = useCreateCurriculum()
  const update = useUpdateCurriculum()
  const remove = useDeleteCurriculum()
  const { data: topics } = useTopics()

  const [modal, setModal] = useState<null | 'create' | number>(null)
  const [name, setName] = useState('')
  const [topicIds, setTopicIds] = useState<number[]>([])
  const [search, setSearch] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const openCreate = () => {
    setName('')
    setTopicIds([])
    setSearch('')
    setModal('create')
  }

  const openEdit = (c: ApiCurriculum) => {
    setName(c.name)
    setTopicIds(c.topics.map((t) => t.topicId))
    setSearch('')
    setModal(c.id)
  }

  const topicMap = useMemo(() => {
    const m = new Map<number, string>()
    topics?.forEach((t) => m.set(t.id, t.name))
    return m
  }, [topics])

  const filteredTopics = useMemo(() => {
    if (!topics) return []
    const q = search.toLowerCase().trim()
    return topics.filter((t) => !topicIds.includes(t.id) && t.name.toLowerCase().includes(q))
  }, [topics, topicIds, search])

  const addTopic = (id: number) => {
    if (!topicIds.includes(id)) setTopicIds((prev) => [...prev, id])
    setSearch('')
    setShowDropdown(false)
    inputRef.current?.focus()
  }

  const removeTopic = (id: number) => {
    setTopicIds((prev) => prev.filter((x) => x !== id))
  }

  const save = () => {
    const data: CreateCurriculumDto = { name, topicIds }
    if (modal === 'create') {
      create.mutate(data, { onSuccess: () => setModal(null) })
    } else {
      update.mutate({ id: modal as number, data }, { onSuccess: () => setModal(null) })
    }
  }

  return (
    <AdminLayout>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Учебные программы</h1>
        <button
          type="button"
          onClick={openCreate}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-light"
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
                <th className="px-5 py-3 font-medium">Темы</th>
                <th className="w-[80px] px-5 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {curriculums?.map((c) => (
                <tr key={c.id} className="border-t border-gray-100">
                  <td className="px-5 py-3 font-medium text-gray-900">{c.name}</td>
                  <td className="px-5 py-3 text-gray-600">
                    {c.topics.map((t) => t.topic.name).join(', ')}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(c)}
                        className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-primary"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm('Удалить программу?')) remove.mutate(c.id)
                        }}
                        className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {curriculums?.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-5 py-8 text-center text-gray-400">
                    Нет программ
                  </td>
                </tr>
              )}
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
            className="w-[520px] rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              {modal === 'create' ? 'Добавить программу' : 'Редактировать программу'}
            </h2>

            <div className="mb-3 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Название</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              />
            </div>

            <div className="mb-6 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Темы</label>

              {topicIds.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-2">
                  {topicIds.map((id) => (
                    <span
                      key={id}
                      className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
                    >
                      {topicMap.get(id) ?? `#${id}`}
                      <button
                        type="button"
                        onClick={() => removeTopic(id)}
                        className="text-primary/60 hover:text-primary"
                      >
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setShowDropdown(true)
                  }}
                  onFocus={() => setShowDropdown(true)}
                  onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
                  placeholder="Поиск темы…"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
                />
                {showDropdown && search.trim() && (
                  <div className="absolute z-10 mt-1 max-h-48 w-full overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg">
                    {filteredTopics.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onMouseDown={() => addTopic(t.id)}
                        className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
                      >
                        {t.name}
                      </button>
                    ))}
                    {filteredTopics.length === 0 && (
                      <div className="px-4 py-2 text-sm text-gray-400">Ничего не найдено</div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setModal(null)}
                className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={save}
                disabled={!name.trim()}
                className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-light disabled:opacity-60"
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

export { AdminCurriculumsPage }
