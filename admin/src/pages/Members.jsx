import { useEffect, useState } from 'react'
import { addMember, deleteMember, getMembers } from '../services/memberService.js'

function Members() {
  const [members, setMembers] = useState([])
  const [name, setName] = useState('')
  const [task, setTask] = useState('')

  useEffect(() => {
    getMembers().then(setMembers)
  }, [])

  async function add(e) {
    e.preventDefault()
    if (!name.trim()) return
    const created = await addMember({ name, task }) // lưu vào MySQL, server trả về bản ghi có id
    setMembers([...members, created])
    setName('')
    setTask('')
  }

  async function remove(id) {
    await deleteMember(id)
    setMembers(members.filter((m) => m.id !== id))
  }

  return (
    <section>
      <h1>Thành viên</h1>
      <form className="card form" onSubmit={add}>
        <input placeholder="Tên" value={name} onChange={(e) => setName(e.target.value)} required />
        <input placeholder="Công việc" value={task} onChange={(e) => setTask(e.target.value)} />
        <button>Thêm</button>
      </form>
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

export default Members
