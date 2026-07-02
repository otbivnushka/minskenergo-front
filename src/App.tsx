import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MainPage } from './components/pages/main-page'
import { SchedulePage } from './components/pages/schedule-page'
import { ScheduleGroupPage } from './components/pages/schedule-group-page'
import { ContactsPage } from './components/pages/contacts-page'
import { PhonebookPage } from './components/pages/phonebook-page'
import { AboutPage } from './components/pages/about-page'
import { AppealsPage, SuperiorOrgPage, ReviewOrderPage, PersonalReceptionPage } from './components/pages'
import { LoginPage } from './components/pages/admin/login-page'
import { AdminGroupsPage } from './components/pages/admin/groups-page'
import { AdminGroupLessonsPage } from './components/pages/admin/group-lessons-page'
import { AdminClassroomsPage } from './components/pages/admin/classrooms-page'
import { AdminTopicsPage } from './components/pages/admin/topics-page'
import { AdminCurriculumsPage } from './components/pages/admin/curriculums-page'
import { AdminLessonTypesPage } from './components/pages/admin/lesson-types-page'
import { AdminDepartmentsPage } from './components/pages/admin/departments-page'
import { AdminContactsPage } from './components/pages/admin/contacts-page'
import { AdminAboutPage } from './components/pages/admin/about-page'
import AdminAboutEditPage from './components/pages/admin/about-edit-page'
import { AdminAppealInfoPage } from './components/pages/admin/appeal-info-page'
import AdminAppealInfoEditPage from './components/pages/admin/appeal-info-edit-page'
import { AdminUsersPage } from './components/pages/admin/users-page'
import { AdminWarningsPage } from './components/pages/admin/warnings-page'
import { AdminImagesPage } from './components/pages/admin/images-page'
import { AdminSlidesPage } from './components/pages/admin/slides-page'
import { ProtectedRoute } from './components/widgets/protected-route'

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
        <Route path="/appeals/superior-org" element={<SuperiorOrgPage />} />
        <Route path="/appeals/review-order" element={<ReviewOrderPage />} />
        <Route path="/appeals/personal-reception" element={<PersonalReceptionPage />} />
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
          path="/admin/curriculums"
          element={
            <ProtectedRoute>
              <AdminCurriculumsPage />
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
          path="/admin/appeal-info"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminAppealInfoPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/appeal-info/edit"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminAppealInfoEditPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/warnings"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminWarningsPage />
            </ProtectedRoute>
          }
        />
          <Route
          path="/admin/images"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminImagesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/slides"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminSlidesPage />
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
