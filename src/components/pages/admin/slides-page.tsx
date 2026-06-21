import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import React from 'react'
import { AdminLayout } from '@/components/widgets/admin-layout'
import {
  useSlides,
  useCreateSlide,
  useUpdateSlide,
  useDeleteSlide,
} from '@/hooks/queries/useSlides'
import { useImages } from '@/hooks/queries/useImages'
import { getCarouselImageLink, getImageLink } from '@/utils/getImageLink'

const AdminSlidesPage: React.FC = () => {
  const { data: slides, isPending } = useSlides()
  const { data: images } = useImages()
  const create = useCreateSlide()
  const update = useUpdateSlide()
  const remove = useDeleteSlide()
  const [modal, setModal] = useState<null | 'create' | number>(null)
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [imageId, setImageId] = useState<number | ''>('')

  const openCreate = () => {
    setTitle('')
    setSubtitle('')
    setImageId('')
    setModal('create')
  }

  const openEdit = (s: { id: number; title: string; subtitle: string; imageId: number }) => {
    setTitle(s.title)
    setSubtitle(s.subtitle)
    setImageId(s.imageId)
    setModal(s.id)
  }

  const save = () => {
    if (!imageId) return
    const data = { title, subtitle, imageId: imageId as number }
    if (modal === 'create') {
      create.mutate(data, { onSuccess: () => setModal(null) })
    } else {
      update.mutate({ id: modal as number, data }, { onSuccess: () => setModal(null) })
    }
  }

  return (
    <AdminLayout>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Слайды</h1>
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
      ) : !slides?.length ? (
        <div className="py-10 text-center text-gray-400">Нет слайдов</div>
      ) : (
        <div className="space-y-3">
          {slides.map((s) => (
            <div
              key={s.id}
              className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white px-5 py-4"
            >
              <div className="h-20 w-32 shrink-0 overflow-hidden rounded-lg">
                <img
                  src={getCarouselImageLink(s.image?.filename)}
                  alt={s.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 truncate">{s.title}</div>
                <div className="mt-0.5 text-sm text-gray-500 truncate">{s.subtitle}</div>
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
                    if (confirm('Удалить слайд?')) remove.mutate(s.id)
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
              {modal === 'create' ? 'Добавить слайд' : 'Редактировать слайд'}
            </h2>

            <div className="mb-3 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Заголовок</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              />
            </div>

            <div className="mb-3 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Подзаголовок</label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              />
            </div>

            <div className="mb-6 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Изображение</label>
              <select
                value={imageId}
                onChange={(e) => setImageId(e.target.value ? Number(e.target.value) : '')}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              >
                <option value="">— Выберите изображение —</option>
                {images?.map((img) => (
                  <option key={img.id} value={img.id}>
                    {img.originalName}
                  </option>
                ))}
              </select>
              {imageId && (
                <img
                  src={getImageLink(images?.find((i) => i.id === imageId)?.url ?? '')}
                  alt="preview"
                  className="mt-2 h-32 w-full rounded-lg object-cover"
                />
              )}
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
                disabled={!imageId}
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

export { AdminSlidesPage }
