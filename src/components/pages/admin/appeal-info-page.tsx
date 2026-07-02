import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Pencil, ExternalLink } from 'lucide-react'
import { useAppealInfo } from '../../../hooks/queries/useAppealInfo'
import { AdminLayout } from '../../widgets/admin-layout'

const AdminAppealInfoPage: React.FC = () => {
  const navigate = useNavigate()
  const { data: articles, isPending } = useAppealInfo()

  return (
    <AdminLayout>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Информация об обращениях</h1>
      </div>
      {isPending ? (
        <div className="text-gray-400">Загрузка…</div>
      ) : (
        <div className="space-y-3">
          {articles?.map((a) => (
            <div
              key={a.id}
              className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white px-5 py-4"
            >
              <div className="flex-1">
                <div className="font-semibold text-gray-900">{a.title}</div>
                <div className="mt-1 text-xs text-gray-400">key: {a.key}</div>
                <div className="mt-1 text-xs text-gray-400">
                  {a.updatedAt ? `Обновлено: ${new Date(a.updatedAt).toLocaleDateString()}` : ''}
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => navigate(`/admin/appeal-info/edit?id=${a.id}`)}
                  className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <Pencil size={16} /> <ExternalLink size={16} />
                  Редактировать
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  )
}

export { AdminAppealInfoPage }
