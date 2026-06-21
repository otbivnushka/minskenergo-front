import React from 'react'
import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import {
  useUsers,
  useCreateUser,
  useUpdateUser,
  useDeleteUser,
} from '../../../hooks/queries/useUsers'
import { AdminLayout } from '../../widgets/admin-layout'

const AdminUsersPage: React.FC = () => {
  const { data: users, isPending } = useUsers()
  const create = useCreateUser()
  const update = useUpdateUser()
  const remove = useDeleteUser()
  const [modal, setModal] = useState<null | 'create' | number>(null)
  const [username, setUsername] = useState('')
  const [role, setRole] = useState<'admin' | 'methodist'>('methodist')
  const [password, setPassword] = useState('')

  const openCreate = () => {
    setUsername('')
    setRole('methodist')
    setPassword('')
    setModal('create')
  }
  const openEdit = (u: { id: number; username: string; role: string }) => {
    setUsername(u.username)
    setRole(u.role as 'admin' | 'methodist')
    setPassword('')
    setModal(u.id)
  }

  const save = () => {
    const data: Record<string, unknown> = { username, role }
    if (password) data.password = password
    if (modal === 'create') create.mutate(data as never, { onSuccess: () => setModal(null) })
    else
      update.mutate(
        { id: modal as number, data: data as never },
        { onSuccess: () => setModal(null) },
      )
  }

  return (
    <AdminLayout>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Пользователи</h1>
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
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">Логин</th>
                <th className="px-5 py-3 font-medium">Роль</th>
                <th className="w-[120px] px-5 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {users?.map((u: { id: number; username: string; role: string }) => (
                <tr key={u.id} className="border-t border-gray-100">
                  <td className="px-5 py-3 font-medium text-gray-900">{u.username}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}
                    >
                      {u.role === 'admin' ? 'Администратор' : 'Методист'}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(u)}
                        className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-primary transition-colors"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm('Удалить?')) remove.mutate(u.id)
                        }}
                        className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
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
            className="w-[460px] rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              {modal === 'create' ? 'Добавить' : 'Редактировать'}
            </h2>
            <div className="flex flex-col gap-1 mb-3">
              <label className="text-sm font-medium text-gray-700">Логин</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1 mb-3">
              <label className="text-sm font-medium text-gray-700">Роль</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as 'admin' | 'methodist')}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary bg-white"
              >
                <option value="methodist">Методист</option>
                <option value="admin">Администратор</option>
              </select>
            </div>
            <div className="flex flex-col gap-1 mb-6">
              <label className="text-sm font-medium text-gray-700">
                {modal === 'create' ? 'Пароль' : 'Новый пароль (оставьте пустым без изменений)'}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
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

export { AdminUsersPage }
