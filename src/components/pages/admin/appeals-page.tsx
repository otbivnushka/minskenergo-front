import React from 'react'
import type { ApiAppeal } from '../../../api/dto/appeals.dto'
import { useAppeals, useMarkAppealRead, useDeleteAppeal } from '../../../hooks/queries/useAppeals'
import { Check, Trash2 } from 'lucide-react'
import { clsx } from 'clsx'
import { AdminLayout } from '../../widgets/admin-layout'

const AdminAppealsPage: React.FC = () => {
  const { data: appeals, isPending } = useAppeals()
  const markRead = useMarkAppealRead()
  const remove = useDeleteAppeal()

  return (
    <AdminLayout>
      <h1 className="mb-4 text-2xl font-semibold text-gray-900">Обращения</h1>
      {isPending ? (
        <div className="text-gray-400">Загрузка…</div>
      ) : (
        <div className="space-y-3">
          {appeals?.map((a: ApiAppeal) => (
            <div
              key={a.id}
              className={clsx(
                'flex items-start gap-4 rounded-xl border px-5 py-4',
                a.isRead ? 'bg-gray-50 border-gray-200' : 'bg-white border-primary/30',
              )}
            >
              <div className="flex-1">
                <div
                  className={clsx(
                    'text-sm',
                    a.isRead ? 'text-gray-500' : 'font-medium text-gray-900',
                  )}
                >
                  {a.text}
                </div>
                <div className="mt-1 text-xs text-gray-400">
                  {new Date(a.createdAt).toLocaleString('ru')}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {!a.isRead && (
                  <button
                    type="button"
                    onClick={() => markRead.mutate(a.id)}
                    className="rounded-lg p-1.5 text-gray-400 hover:bg-green-50 hover:text-green-600 transition-colors"
                  >
                    <Check size={16} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Удалить?')) remove.mutate(a.id)
                  }}
                  className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          {!appeals?.length && <div className="text-center text-gray-400 py-10">Нет обращений</div>}
        </div>
      )}
    </AdminLayout>
  )
}

export { AdminAppealsPage }
