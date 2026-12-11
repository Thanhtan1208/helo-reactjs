import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import * as userRepository from '../repositories/userRepository.js'
import { HttpError } from '../utils/HttpError.js'
import { verifyPassword } from '../utils/password.js'

export const TOKEN_TTL_SECONDS = 24 * 60 * 60 // đăng nhập giữ 1 ngày

// Đúng → trả { user, token }. Sai user hay sai mật khẩu đều báo chung 1 câu (không lộ user nào tồn tại).
export async function login({ username, password }) {
  const user = await userRepository.findByUsername(username)
  if (!user || !(await verifyPassword(password, user.password_hash))) {
    throw new HttpError(401, 'Sai tên đăng nhập hoặc mật khẩu')
  }
  const payload = { id: user.id, username: user.username }
  const token = jwt.sign(payload, env.jwtSecret, { expiresIn: TOKEN_TTL_SECONDS })
  return { user: payload, token }
}

// Token hợp lệ → { id, username }; sai/hết hạn → ném 401
export function verifyToken(token) {
  try {
    const { id, username } = jwt.verify(token, env.jwtSecret)
    return { id, username }
  } catch {
    throw new HttpError(401, 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại')
  }
}
