import { NavLink } from 'react-router'

const MENU = [
  { to: '/', label: 'Tổng quan' },
  { to: '/members', label: 'Thành viên' },
]

function Sidebar() {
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
    </aside>
  )
}

export default Sidebar
