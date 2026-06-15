import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MainPage } from './components/pages/MainPage'
import { SchedulePage } from './components/pages/SchedulePage'
import { ScheduleGroupPage } from './components/pages/ScheduleGroupPage'
import { ContactsPage } from './components/pages/ContactsPage'
import { PhonebookPage } from './components/pages/PhonebookPage'
import { AboutPage } from './components/pages/AboutPage'
import { AppealsPage } from './components/pages/AppealsPage'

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
      </Routes>
    </BrowserRouter>
  )
}
