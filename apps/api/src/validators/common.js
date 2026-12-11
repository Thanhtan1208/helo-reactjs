import { HttpError } from '../utils/HttpError.js'

// Lấy chuỗi đã trim; bắt buộc/giới hạn độ dài → sai thì ném 400
export function text(value, { label, max, required = false }) {
  const s = String(value ?? '').trim()
  if (required && !s) throw new HttpError(400, `Vui lòng nhập ${label}`)
  if (s.length > max) throw new HttpError(400, `${label} tối đa ${max} ký tự`)
  return s
}

export function parseId(value) {
  const id = Number(value)
  if (!Number.isInteger(id) || id <= 0) throw new HttpError(400, 'ID không hợp lệ')
  return id
}
