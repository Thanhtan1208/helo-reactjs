import { Link } from 'react-router'
import Clock from './Clock.jsx'

function HomePage() {
  return (
    <section>
      <h1>Hello React 👋</h1>
      <p>Chào mừng đến với dự án nhóm. Sửa <code>apps/client/src/features/home/HomePage.jsx</code> rồi lưu để thấy trang tự cập nhật.</p>

      <Clock />

      <p>
        Xem <Link to="/members">danh sách thành viên</Link> hoặc <Link to="/contact">gửi liên hệ</Link> cho nhóm.
      </p>
    </section>
  )
}

export default HomePage
