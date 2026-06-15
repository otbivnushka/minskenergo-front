import { create } from 'zustand'
import type { ApiUser } from '../api/dto/auth.dto'

interface AuthState {
  user: ApiUser | null
  token: string | null
  isAuthenticated: boolean
  login: (token: string, user: ApiUser) => void
  logout: () => void
}

function loadAuth(): { token: string | null; user: ApiUser | null } {
  const token = localStorage.getItem('accessToken')
  const raw = localStorage.getItem('user')
  let user: ApiUser | null = null
  if (raw) {
    try { user = JSON.parse(raw) as ApiUser } catch { localStorage.removeItem('user') }
  }
  return { token, user }
}

const initial = loadAuth()

export const useAuthStore = create<AuthState>((set) => ({
  user: initial.user,
  token: initial.token,
  isAuthenticated: !!initial.token,
  login: (token, user) => {
    localStorage.setItem('accessToken', token)
    localStorage.setItem('user', JSON.stringify(user))
    set({ token, user, isAuthenticated: true })
  },
  logout: () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('user')
    set({ token: null, user: null, isAuthenticated: false })
  },
}))
