import { useState, useCallback } from 'react'
import Cropper, { type Area } from 'react-easy-crop'
import React from 'react'

interface ImageCropModalProps {
  file: File
  onCrop: (blob: Blob) => void
  onCancel: () => void
}

function getCroppedImg(imageSrc: string, pixelCrop: Area): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = pixelCrop.width
      canvas.height = pixelCrop.height
      const ctx = canvas.getContext('2d')
      if (!ctx) { reject(new Error('No canvas context')); return }
      ctx.drawImage(
        img,
        pixelCrop.x, pixelCrop.y, pixelCrop.width, pixelCrop.height,
        0, 0, pixelCrop.width, pixelCrop.height,
      )
      canvas.toBlob((b) => {
        if (b) resolve(b)
        else reject(new Error('Canvas toBlob failed'))
      }, 'image/jpeg', 0.9)
    }
    img.onerror = reject
    img.src = imageSrc
  })
}

const ImageCropModal: React.FC<ImageCropModalProps> = ({ file, onCrop, onCancel }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [aspectMode, setAspectMode] = useState<'slide' | 'free'>('slide')
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null)
  const [loading, setLoading] = useState(false)

  const imageSrc = URL.createObjectURL(file)

  const onCropComplete = useCallback((_: Area, croppedPixels: Area) => {
    setCroppedAreaPixels(croppedPixels)
  }, [])

  const handleCrop = async () => {
    if (!croppedAreaPixels) return
    setLoading(true)
    try {
      const blob = await getCroppedImg(imageSrc, croppedAreaPixels)
      onCrop(blob)
    } finally {
      setLoading(false)
      URL.revokeObjectURL(imageSrc)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onCancel}
    >
      <div
        className="w-[700px] rounded-xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Обрезка изображения</h2>

        <div className="mb-3 flex gap-3">
          <button
            type="button"
            onClick={() => setAspectMode('slide')}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              aspectMode === 'slide'
                ? 'bg-primary text-white'
                : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Для слайда (2:1)
          </button>
          <button
            type="button"
            onClick={() => setAspectMode('free')}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              aspectMode === 'free'
                ? 'bg-primary text-white'
                : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Произвольно
          </button>
        </div>

        <div className="relative h-[400px] rounded-lg bg-gray-100">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={aspectMode === 'slide' ? 2 / 1 : undefined}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
        </div>

        <div className="mt-3 flex items-center gap-3">
          <span className="text-sm text-gray-500">Zoom:</span>
          <input
            type="range"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="flex-1"
          />
        </div>

        <div className="mt-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Отмена
          </button>
          <button
            type="button"
            onClick={handleCrop}
            disabled={loading || !croppedAreaPixels}
            className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary transition-colors disabled:opacity-60"
          >
            {loading ? 'Обрезка…' : 'Обрезать и загрузить'}
          </button>
        </div>
      </div>
    </div>
  )
}

export { ImageCropModal }
