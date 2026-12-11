// Layout có Sidebar + "cổng gác": chưa đăng nhập thì chuyển sang /login
import { Navigate, Outlet } from 'react-router'
import Sidebar from '../components/Sidebar.jsx'
import { useAuth } from '../features/auth/authContext.js'

function AdminLayout() {
  const { user, loading } = useAuth()

  if (loading) return <p className="center">Đang tải...</p>
  if (!user) return <Navigate to="/login" replace />

  return (
    <div className="layout">
      <Sidebar />
      <main>
        <Outlet /> {/* trang con (Dashboard, Members...) hiện ở đây */}
      </main>
    </div>
  )
}

export default AdminLayout
