import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getMembers } from '../members/memberApi.js'
import { countContacts } from '../contacts/contactApi.js'

function DashboardPage() {
  const [stats, setStats] = useState({ members: 0, contacts: 0 })

  useEffect(() => {
    // Gọi 2 API cùng lúc, chờ cả 2 xong
    Promise.all([getMembers(), countContacts()])
      .then(([members, contacts]) => setStats({ members: members.length, contacts: contacts.total }))
      .catch(() => {}) // 401 đã được lib/api xử lý (chuyển về /login)
  }, [])

  return (
    <section>
      <h1>Tổng quan</h1>
      <div className="stats">
        <Link to="/members" className="card stat"><b>{stats.members}</b>Thành viên</Link>
        <Link to="/contacts" className="card stat"><b>{stats.contacts}</b>Liên hệ</Link>
      </div>
    </section>
  )
}

export default DashboardPage
