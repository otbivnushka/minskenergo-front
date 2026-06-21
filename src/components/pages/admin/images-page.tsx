import { useState, useRef } from 'react'
import { Upload, Trash2 } from 'lucide-react'
import React from 'react'
import { AdminLayout } from '../../widgets/admin-layout'
import { useImages, useUploadImage, useDeleteImage } from '../../../hooks/queries/useImages'
import { getImageLink } from '@/utils/getImageLink'
import { ImageCropModal } from '../../shared/ImageCropModal'

const AdminImagesPage: React.FC = () => {
  const { data: images, isPending } = useImages()
  const upload = useUploadImage()
  const remove = useDeleteImage()
  const inputRef = useRef<HTMLInputElement>(null)
  const [cropFile, setCropFile] = useState<File | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) setCropFile(file)
    if (inputRef.current) inputRef.current.value = ''
  }

  const handleCrop = (blob: Blob) => {
    const file = new File([blob], cropFile!.name.replace(/\.[^.]+$/, '.jpg'), { type: 'image/jpeg' })
    upload.mutate(file)
    setCropFile(null)
  }

  return (
    <AdminLayout>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Изображения</h1>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={upload.isPending}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary transition-colors disabled:opacity-60"
        >
          <Upload size={18} />
          {upload.isPending ? 'Загрузка…' : 'Загрузить'}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {isPending ? (
        <div className="text-gray-400">Загрузка…</div>
      ) : !images?.length ? (
        <div className="py-10 text-center text-gray-400">Нет изображений</div>
      ) : (
        <div className="grid grid-cols-4 gap-4">
          {images.map((img) => (
            <div
              key={img.id}
              className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white"
            >
              <div className="aspect-4/3 overflow-hidden">
                <img
                  src={getImageLink(img.url)}
                  alt={img.originalName}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="px-3 py-2">
                <div className="truncate text-sm text-gray-700">{img.originalName}</div>
                <div className="text-xs text-gray-400">
                  {new Date(img.createdAt).toLocaleDateString('ru')}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Удалить изображение?')) remove.mutate(img.id)
                }}
                className="absolute right-2 top-2 rounded-lg bg-white/80 p-1.5 text-gray-500 opacity-0 shadow-sm transition-opacity hover:bg-red-50 hover:text-red-500 group-hover:opacity-100"
              >
                <Trash2 size={16} />
              </button>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(getImageLink(img.url));
                }}
                className="text-[10px] absolute left-2 top-2 rounded-lg bg-white/80 p-1.5 text-gray-500 opacity-0 shadow-sm transition-opacity hover:bg-red-50 hover:text-purple-500 active:bg-green-50 active:text-green-500 group-hover:opacity-100"
              >
                Скопировать ссылку
              </button>
            </div>
          ))}
        </div>
      )}

      {cropFile && (
        <ImageCropModal
          file={cropFile}
          onCrop={handleCrop}
          onCancel={() => setCropFile(null)}
        />
      )}
    </AdminLayout>
  )
}

export { AdminImagesPage }
