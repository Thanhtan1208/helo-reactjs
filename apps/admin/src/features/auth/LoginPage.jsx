import { useState } from 'react'
import { Navigate } from 'react-router'
import { LIMITS } from '@hello/shared'
import { useAuth } from './authContext.js'

function LoginPage() {
  const { user, loading, login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  if (loading) return <p className="center">Đang tải...</p>
  if (user) return <Navigate to="/" replace /> // đã đăng nhập → vào thẳng trang quản trị

  async function submit(e) {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      await login(username, password)
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="login">
      <form className="card form-stack" onSubmit={submit}>
        <h1>Đăng nhập Admin</h1>
        <input
          placeholder="Tên đăng nhập"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          maxLength={LIMITS.username}
          required
          autoFocus
        />
        <input
          type="password"
          placeholder="Mật khẩu"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="error">{error}</p>}
        <button disabled={sending}>{sending ? 'Đang đăng nhập...' : 'Đăng nhập'}</button>
      </form>
    </div>
  )
}

export default LoginPage
