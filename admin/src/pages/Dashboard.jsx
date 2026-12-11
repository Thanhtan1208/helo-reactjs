import { useEffect, useState } from 'react'
import { getMembers } from '../services/memberService.js'

function Dashboard() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    getMembers().then((list) => setCount(list.length))
  }, [])

  return (
    <section>
      <h1>Tổng quan</h1>
      <div className="card">Số thành viên: <b>{count}</b></div>
    </section>
  )
}

export default Dashboard
