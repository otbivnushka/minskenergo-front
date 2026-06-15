import type { ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  Users,
  GraduationCap,
  Building2,
  BookOpen,
  ClipboardList,
  Phone,
  Mail,
  FileText,
  MessageSquareText,
  Shield,
  LogOut,
  ArrowLeftFromLine,
} from 'lucide-react'
import { clsx } from 'clsx'
import { useAuthStore } from '../../stores/authStore'

interface Props {
  children: ReactNode
}

const navItems = [
  { to: '/admin/groups', label: 'Группы', icon: Users, roles: ['admin', 'methodist'] },
  {
    to: '/admin/teachers',
    label: 'Преподаватели',
    icon: GraduationCap,
    roles: ['admin', 'methodist'],
  },
  { to: '/admin/classrooms', label: 'Аудитории', icon: Building2, roles: ['admin', 'methodist'] },
  { to: '/admin/topics', label: 'Темы', icon: BookOpen, roles: ['admin', 'methodist'] },
  {
    to: '/admin/lesson-types',
    label: 'Виды занятий',
    icon: ClipboardList,
    roles: ['admin', 'methodist'],
  },
  { to: '/admin/departments', label: 'Справочник', icon: Phone, roles: ['admin'] },
  { to: '/admin/contacts', label: 'Контакты', icon: Mail, roles: ['admin'] },
  { to: '/admin/about', label: 'Об организации', icon: FileText, roles: ['admin'] },
  { to: '/admin/appeals', label: 'Обращения', icon: MessageSquareText, roles: ['admin'] },
  { to: '/admin/users', label: 'Пользователи', icon: Shield, roles: ['admin'] },
]

export function AdminLayout({ children }: Props) {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const role = user?.role ?? 'methodist'

  return (
    <div className="flex h-full bg-gray-50">
      <aside className="flex w-[240px] shrink-0 flex-col bg-primary text-white">
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-lg font-bold">
            УЦ
          </div>
          <div>
            <div className="text-sm font-semibold leading-tight">Учебный центр</div>
            <div className="text-xs leading-tight text-white/60">Панель управления</div>
          </div>
        </div>

        <nav className="scrollbar-kiosk flex-1 overflow-y-auto px-3 py-4">
          {navItems
            .filter((item) => item.roles.includes(role))
            .map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/admin'}
                className={({ isActive }) =>
                  clsx(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                    isActive
                      ? 'bg-white/15 font-semibold text-white'
                      : 'text-white/70 hover:bg-white/10 hover:text-white',
                  )
                }
              >
                <item.icon size={18} strokeWidth={1.8} />
                {item.label}
              </NavLink>
            ))}
        </nav>

        <div className="border-t border-white/10 px-3 py-3">
          <div className="mb-2 px-3 text-xs text-white/50">
            {user?.username} · {user?.role === 'admin' ? 'Администратор' : 'Методист'}
          </div>
          <button
            type="button"
            onClick={() => {
              logout()
              navigate('/login')
            }}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/70 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogOut size={18} strokeWidth={1.8} />
            Выйти
          </button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6">
          <div />
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors"
          >
            <ArrowLeftFromLine size={16} />
            На сайт
          </button>
        </header>
        <main className="scrollbar-kiosk flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  )
}
