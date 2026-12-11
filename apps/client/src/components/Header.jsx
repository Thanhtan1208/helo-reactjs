import { NavLink } from 'react-router'
import reactLogo from '../assets/react.svg'

const MENU = [
  { to: '/', label: 'Trang chủ' },
  { to: '/members', label: 'Thành viên' },
  { to: '/about', label: 'Giới thiệu' },
  { to: '/contact', label: 'Liên hệ' },
]

function Header() {
  return (
    <header className="header">
      <img src={reactLogo} alt="React logo" width="32" height="32" />
      <strong>Dự án nhóm</strong>
      <nav>
        {MENU.map((m) => (
          // NavLink tự gắn class "active" khi đang ở trang đó
          <NavLink key={m.to} to={m.to} end>
            {m.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Header
