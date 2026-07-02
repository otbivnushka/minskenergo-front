import { useEffect, useRef, useState } from 'react'
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import SunEditor, { plugins } from 'suneditor'
import 'suneditor/css/editor'
import 'suneditor/css/contents'
import { Api } from '../../../api'
import { queryKeys } from '../../../api/keys'
import { AdminLayout } from '../../widgets/admin-layout'

const AdminAboutEditPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const qc = useQueryClient()
  const id = Number(searchParams.get('id'))
  const [saving, setSaving] = useState(false)
  const editorRef = useRef<HTMLDivElement>(null)
  const editor = useRef<ReturnType<typeof SunEditor.create> | null>(null)

  const contentFromState = (location.state as { content?: string } | null)?.content ?? ''

  useEffect(() => {
    if (editorRef.current && !editor.current) {
      editor.current = SunEditor.create(editorRef.current, {
        plugins,
        value: contentFromState,
        height: '700',
        buttonList: [
          ['undo', 'redo'],
          ['bold', 'italic', 'underline', 'strike'],
          ['fontColor', 'backgroundColor'],
          ['align', 'list', 'outdent', 'indent'],
          ['table', 'link', 'image'],
          ['removeFormat'],
          ['codeView', 'fullScreen'],
        ],
      })
    }
    return () => {
      editor.current?.destroy()
      editor.current = null
    }
  }, [])

  const handleSave = async () => {
    if (Number.isNaN(id)) return
    const html = editor.current?.$.html.get() ?? ''
    setSaving(true)
    try {
      await Api.about.update(id, { content: html })
      await qc.invalidateQueries({ queryKey: queryKeys.about.all })
      navigate('/admin/about')
    } finally {
      setSaving(false)
    }
  }

  if (Number.isNaN(id)) {
    return (
      <AdminLayout>
        <div className="text-gray-500">Некорректный ID</div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Редактирование статьи</h1>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => navigate('/admin/about')}
            className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700"
          >
            Назад
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white disabled:opacity-60"
          >
            {saving ? 'Сохранение...' : 'Сохранить'}
          </button>
        </div>
      </div>
      <p className="mb-4 text-sm text-gray-500">
        Чтобы добавить изображение — сначала загрузите его на вкладке «Изображение», скопируйте ссылку, затем вставьте через кнопку «Изображение» → ссылка.
      </p>
      <div ref={editorRef} />
    </AdminLayout>
  )
}

export default AdminAboutEditPage