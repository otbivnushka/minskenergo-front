import React from 'react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogIn, AlertCircle } from 'lucide-react'
import { Api } from '../../../api'
import { useAuthStore } from '../../../stores/authStore'

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const login = useAuthStore((s) => s.login)
  const navigate = useNavigate()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!username.trim() || !password.trim()) return
    setLoading(true)
    setError('')
    try {
      const res = await Api.auth.login(username, password)
      login(res.accessToken, res.user)
      navigate('/admin/groups')
    } catch {
      setError('Неверный логин или пароль')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-full items-center justify-center bg-primary">
      <form
        onSubmit={handleSubmit}
        className="flex w-[400px] flex-col gap-6 rounded-2xl bg-white px-10 py-12 shadow-2xl"
      >
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-white">
            УЦ
          </div>
          <h1 className="text-2xl font-semibold text-gray-900">Вход в панель управления</h1>
          <p className="mt-1 text-sm text-gray-500">Учебный центр Минскэнерго</p>
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Логин</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
            autoFocus
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Пароль</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-white hover:bg-primary disabled:opacity-50 transition-colors"
        >
          <LogIn size={20} />
          {loading ? 'Вход...' : 'Войти'}
        </button>
      </form>
    </div>
  )
}

export { LoginPage }
