// app/ = khung ứng dụng: khai báo route. Mọi trang trong AdminLayout đều cần đăng nhập.
import { Navigate, Route, Routes } from 'react-router'
import AdminLayout from './AdminLayout.jsx'
import LoginPage from '../features/auth/LoginPage.jsx'
import DashboardPage from '../features/dashboard/DashboardPage.jsx'
import MembersPage from '../features/members/MembersPage.jsx'
import ContactsPage from '../features/contacts/ContactsPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<AdminLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/members" element={<MembersPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
