import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MainPage } from './components/pages/MainPage'
import { SchedulePage } from './components/pages/SchedulePage'
import { ScheduleGroupPage } from './components/pages/ScheduleGroupPage'
import { ContactsPage } from './components/pages/ContactsPage'
import { PhonebookPage } from './components/pages/PhonebookPage'
import { AboutPage } from './components/pages/AboutPage'
import { AppealsPage } from './components/pages/AppealsPage'
import { LoginPage } from './components/pages/admin/LoginPage'
import { AdminGroupsPage } from './components/pages/admin/AdminGroupsPage'
import { AdminGroupLessonsPage } from './components/pages/admin/AdminGroupLessonsPage'
import { AdminTeachersPage } from './components/pages/admin/AdminTeachersPage'
import { AdminClassroomsPage } from './components/pages/admin/AdminClassroomsPage'
import { AdminTopicsPage } from './components/pages/admin/AdminTopicsPage'
import { AdminLessonTypesPage } from './components/pages/admin/AdminLessonTypesPage'
import { AdminDepartmentsPage } from './components/pages/admin/AdminDepartmentsPage'
import { AdminContactsPage } from './components/pages/admin/AdminContactsPage'
import { AdminAboutPage } from './components/pages/admin/AdminAboutPage'
import AdminAboutEditPage from './components/pages/admin/AdminAboutEditPage'
import { AdminAppealsPage } from './components/pages/admin/AdminAppealsPage'
import { AdminUsersPage } from './components/pages/admin/AdminUsersPage'
import { ProtectedRoute } from './components/admin/ProtectedRoute'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/schedule/:groupId" element={<ScheduleGroupPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/phonebook" element={<PhonebookPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/appeals" element={<AppealsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<Navigate to="/admin/groups" replace />} />
        <Route
          path="/admin/groups"
          element={
            <ProtectedRoute>
              <AdminGroupsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/groups/:groupId/lessons"
          element={
            <ProtectedRoute>
              <AdminGroupLessonsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/teachers"
          element={
            <ProtectedRoute>
              <AdminTeachersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/classrooms"
          element={
            <ProtectedRoute>
              <AdminClassroomsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/topics"
          element={
            <ProtectedRoute>
              <AdminTopicsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/lesson-types"
          element={
            <ProtectedRoute>
              <AdminLessonTypesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/departments"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDepartmentsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/contacts"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminContactsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/about"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminAboutPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/about/edit"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminAboutEditPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/appeals"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminAppealsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminUsersPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
