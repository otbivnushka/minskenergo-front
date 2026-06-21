import React from 'react'
import { useState, useRef } from 'react'
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { Editor } from '@tinymce/tinymce-react'
import type { Editor as TinyMCEEditor } from 'tinymce'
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
  const editorRef = useRef<TinyMCEEditor | null>(null)

  const contentFromState = (location.state as { content?: string } | null)?.content ?? ''

  const handleSave = async () => {
    if (Number.isNaN(id)) return
    const html = editorRef.current?.getContent() ?? ''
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
            {saving ? 'Сохранение…' : 'Сохранить'}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <Editor
          apiKey={import.meta.env.VITE_TINYMCE_API_KEY}
          onInit={(_evt, editor) => {
            editorRef.current = editor
          }}
          initialValue={contentFromState}
          init={{
            height: 700,
            menubar: true,
            content_css: '/editor-content.css',
            plugins: [
              'advlist',
              'autolink',
              'lists',
              'link',
              'image',
              'charmap',
              'preview',
              'anchor',
              'searchreplace',
              'visualblocks',
              'code',
              'fullscreen',
              'insertdatetime',
              'media',
              'table',
              'help',
              'wordcount',
            ],
            toolbar:
              'undo redo | blocks | bold italic forecolor | ' +
              'alignleft aligncenter alignright alignjustify | ' +
              'bullist numlist outdent indent | removeformat | help',
          }}
        />
      </div>
    </AdminLayout>
  )
}

export default AdminAboutEditPage
