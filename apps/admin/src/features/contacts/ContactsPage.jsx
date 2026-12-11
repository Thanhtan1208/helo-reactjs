import { useEffect, useState } from 'react'
import { deleteContact, getContacts } from './contactApi.js'

function ContactsPage() {
  const [contacts, setContacts] = useState([])

  useEffect(() => {
    getContacts().then(setContacts).catch(() => {})
  }, [])

  async function remove(id) {
    if (!confirm('Xóa tin nhắn này?')) return
    await deleteContact(id)
    setContacts(contacts.filter((c) => c.id !== id))
  }

  return (
    <section>
      <h1>Liên hệ</h1>
      {contacts.length === 0 && <p>Chưa có tin nhắn nào.</p>}
      {contacts.map((c) => (
        <div key={c.id} className="card">
          <div className="row">
            <b>{c.name}</b>
            <a href={`mailto:${c.email}`}>{c.email}</a>
            <small>{new Date(c.created_at).toLocaleString('vi-VN')}</small>
            <button onClick={() => remove(c.id)}>Xóa</button>
          </div>
          <p className="message">{c.message}</p>
        </div>
      ))}
    </section>
  )
}

export default ContactsPage
