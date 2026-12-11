// Dùng request gốc (không tự chuyển trang khi 401): ở đây 401 là chuyện bình thường = chưa đăng nhập
import { request } from '@hello/shared'

export const getMe = () => request('/api/auth/me')

export const login = (username, password) =>
  request('/api/auth/login', { method: 'POST', body: { username, password } })

export const logout = () => request('/api/auth/logout', { method: 'POST' })
