import { useEffect, useState } from 'react'
import { LIMITS } from '@hello/shared'
import { addMember, deleteMember, getMembers } from './memberApi.js'

function MembersPage() {
  const [members, setMembers] = useState([])
  const [name, setName] = useState('')
  const [task, setTask] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    getMembers().then(setMembers).catch((e) => setError(e.message))
  }, [])

  async function add(e) {
    e.preventDefault()
    setError('')
    try {
      const created = await addMember({ name, task }) // lưu vào MySQL, server trả về bản ghi có id
      setMembers([...members, created])
      setName('')
      setTask('')
    } catch (err) {
      setError(err.message)
    }
  }

  async function remove(id) {
    if (!confirm('Xóa thành viên này?')) return
    try {
      await deleteMember(id)
      setMembers(members.filter((m) => m.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section>
      <h1>Thành viên</h1>
      <form className="card form" onSubmit={add}>
        <input placeholder="Tên" value={name} onChange={(e) => setName(e.target.value)} maxLength={LIMITS.memberName} required />
        <input placeholder="Công việc" value={task} onChange={(e) => setTask(e.target.value)} maxLength={LIMITS.memberTask} />
        <button>Thêm</button>
      </form>
      {error && <p className="error">{error}</p>}
      <table className="card">
        <thead>
          <tr><th>Tên</th><th>Công việc</th><th></th></tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.id}>
              <td>{m.name}</td>
              <td>{m.task}</td>
              <td>
                <button onClick={() => remove(m.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default MembersPage
