import { env } from '../config/env.js'
import * as authService from '../services/authService.js'
import { validateLogin } from '../validators/authValidator.js'

// httpOnly: JavaScript trên trang không đọc được token (chống đánh cắp qua XSS)
// sameSite strict: trang web khác không gửi kèm cookie này được (chống CSRF)
const COOKIE = {
  httpOnly: true,
  sameSite: 'strict',
  secure: env.isProduction, // production chạy HTTPS thì chỉ gửi qua HTTPS
  path: '/',
}

export async function login(req, res) {
  const { user, token } = await authService.login(validateLogin(req.body))
  res.cookie('token', token, { ...COOKIE, maxAge: authService.TOKEN_TTL_SECONDS * 1000 })
  res.json({ user })
}

export function logout(req, res) {
  res.clearCookie('token', COOKIE)
  res.status(204).end()
}

export function me(req, res) {
  res.json({ user: req.user })
}
