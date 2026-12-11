import { useState } from 'react'
import { LIMITS } from '@hello/shared'
import { sendContact } from './contactApi.js'

const EMPTY = { name: '', email: '', message: '' }

function ContactPage() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('') // '' | 'sending' | 'sent' | thông báo lỗi

  // 1 hàm dùng cho mọi ô input: dựa vào thuộc tính name của ô
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      await sendContact(form)
      setForm(EMPTY)
      setStatus('sent')
    } catch (err) {
      setStatus(err.message)
    }
  }

  return (
    <section>
      <h1>Liên hệ</h1>
      <form className="card form-stack" onSubmit={submit}>
        <input name="name" placeholder="Họ tên" value={form.name} onChange={change} maxLength={LIMITS.contactName} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} maxLength={LIMITS.contactEmail} required />
        <textarea name="message" placeholder="Nội dung" rows={5} value={form.message} onChange={change} maxLength={LIMITS.contactMessage} required />
        <button disabled={status === 'sending'}>{status === 'sending' ? 'Đang gửi...' : 'Gửi'}</button>
        {status === 'sent' && <p className="success">Đã gửi! Nhóm sẽ phản hồi sớm.</p>}
        {status && status !== 'sending' && status !== 'sent' && <p className="error">{status}</p>}
      </form>
    </section>
  )
}

export default ContactPage
