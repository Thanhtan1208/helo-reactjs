import { NavLink } from 'react-router'
import { useAuth } from '../features/auth/authContext.js'

const MENU = [
  { to: '/', label: 'Tổng quan' },
  { to: '/members', label: 'Thành viên' },
  { to: '/contacts', label: 'Liên hệ' },
]

function Sidebar() {
  const { user, logout } = useAuth()

  return (
    <aside className="sidebar">
      <strong className="brand">Admin</strong>
      <nav>
        {MENU.map((m) => (
          // NavLink tự gắn class "active" khi URL khớp; end: "/" không active ở mọi trang
          <NavLink key={m.to} to={m.to} end>
            {m.label}
          </NavLink>
        ))}
      </nav>
      <div className="account">
        <small>Xin chào, <b>{user.username}</b></small>
        <button onClick={logout}>Đăng xuất</button>
      </div>
    </aside>
  )
}

export default Sidebar
