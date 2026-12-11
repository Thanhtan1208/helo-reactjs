import { useEffect, useState } from 'react'
import { AuthContext } from './authContext.js'
import * as authApi from './authApi.js'

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true) // đang hỏi server "tôi đã đăng nhập chưa?"

  useEffect(() => {
    authApi
      .getMe()
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  async function login(username, password) {
    const data = await authApi.login(username, password) // sai → throw, LoginPage hiện lỗi
    setUser(data.user)
  }

  async function logout() {
    await authApi.logout()
    setUser(null)
  }

  return <AuthContext value={{ user, loading, login, logout }}>{children}</AuthContext>
}

export default AuthProvider
