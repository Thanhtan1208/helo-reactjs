import { useEffect, useState } from 'react'
import Clock from '../components/Clock.jsx'
import { getMembers } from '../services/memberService.js'

function Home() {
  const [members, setMembers] = useState([])

  useEffect(() => {
    getMembers().then(setMembers)
  }, [])

  return (
    <section>
      <h1>Hello React 👋</h1>
      <p>Chào mừng đến với dự án nhóm. Sửa <code>client/src/pages/Home.jsx</code> rồi lưu để thấy trang tự cập nhật.</p>

      <Clock />

      <h2>Thành viên nhóm</h2>
      <ul>
        {members.map((m) => (
          <li key={m.id}>{m.name} – {m.task}</li>
        ))}
      </ul>
    </section>
  )
}

export default Home
