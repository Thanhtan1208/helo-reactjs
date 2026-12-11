// Gắn vào route cần đăng nhập. Đọc JWT từ cookie httpOnly "token" → req.user
import { HttpError } from '../utils/HttpError.js'
import { verifyToken } from '../services/authService.js'

export function requireAuth(req, res, next) {
  const token = req.cookies?.token
  if (!token) throw new HttpError(401, 'Vui lòng đăng nhập')
  req.user = verifyToken(token)
  next()
}
