import { useEffect, useState } from 'react'
import { getMembers } from './memberApi.js'

function MembersPage() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getMembers()
      .then(setMembers)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section>
      <h1>Thành viên nhóm</h1>
      {loading && <p>Đang tải...</p>}
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {members.map((m) => (
          <div key={m.id} className="card">
            <b>{m.name}</b>
            <p>{m.task}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default MembersPage
