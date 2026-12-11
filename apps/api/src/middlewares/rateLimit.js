// Chặn dò mật khẩu: mỗi IP tối đa `max` lần trong `windowMs`.
// ponytail: lưu trong RAM, restart là reset và không chia sẻ giữa nhiều server; chạy nhiều instance thì dùng Redis.
import { HttpError } from '../utils/HttpError.js'

export function rateLimit({ max, windowMs }) {
  const hits = new Map() // ip → { count, resetAt }
  return (req, res, next) => {
    const now = Date.now()
    const entry = hits.get(req.ip)
    if (!entry || entry.resetAt < now) {
      hits.set(req.ip, { count: 1, resetAt: now + windowMs })
      return next()
    }
    if (++entry.count > max) throw new HttpError(429, 'Thử quá nhiều lần, vui lòng đợi vài phút')
    next()
  }
}
