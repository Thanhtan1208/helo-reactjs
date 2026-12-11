import { LIMITS } from '@hello/shared'
import { text } from './common.js'

export function validateLogin(body = {}) {
  return {
    username: text(body.username, { label: 'tên đăng nhập', max: LIMITS.username, required: true }),
    password: text(body.password, { label: 'mật khẩu', max: 200, required: true }),
  }
}
